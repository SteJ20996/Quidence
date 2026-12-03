'use strict';
// Every geometry answer recomputed from the problem's own statement, with coordinates, independently of the written
// solution where that is possible: a bouncing path by searching for the shortest route, a billiard ball by following
// it, a shadow by bisection, an area by clipping polygons. Values are floating point and are compared with the choices to within 1e-9.
const dist=(p,q)=>Math.hypot(p[0]-q[0],p[1]-q[1]);
const area=pts=>Math.abs(pts.reduce((s,[x,y],i)=>{const[u,v]=pts[(i+1)%pts.length];return s+x*v-u*y;},0))/2;
const deg=d=>d*Math.PI/180;
// The distance from point p to the line through a and b.
const lineDist=(p,a,b)=>Math.abs((b[0]-a[0])*(a[1]-p[1])-(a[0]-p[0])*(b[1]-a[1]))/dist(a,b);
// Where the lines ab and cd cross.
function cross(a,b,c,d){const den=(a[0]-b[0])*(c[1]-d[1])-(a[1]-b[1])*(c[0]-d[0]),u=a[0]*b[1]-a[1]*b[0],v=c[0]*d[1]-c[1]*d[0];
 return[(u*(c[0]-d[0])-(a[0]-b[0])*v)/den,(u*(c[1]-d[1])-(a[1]-b[1])*v)/den];}
// Where two circles cross, as a pair of points.
function circles(c1,r1,c2,r2){const d=dist(c1,c2),a=(r1*r1-r2*r2+d*d)/(2*d),h=Math.sqrt(r1*r1-a*a),m=[c1[0]+a*(c2[0]-c1[0])/d,c1[1]+a*(c2[1]-c1[1])/d];
 return[[m[0]+h*(c2[1]-c1[1])/d,m[1]-h*(c2[0]-c1[0])/d],[m[0]-h*(c2[1]-c1[1])/d,m[1]+h*(c2[0]-c1[0])/d]];}
// The smallest value of a convex function of one variable on [lo, hi].
function least(f,lo,hi){for(let i=0;i<200;i++){const a=lo+(hi-lo)/3,b=hi-(hi-lo)/3;if(f(a)<f(b))hi=b;else lo=a;}return f((lo+hi)/2);}
// Keep the part of a convex polygon where g(x, y) ≤ 0, for a linear g.
function clip(poly,g){const out=[];for(let i=0;i<poly.length;i++){const p=poly[i],q=poly[(i+1)%poly.length],gp=g(p),gq=g(q);
 if(gp<=0)out.push(p);if(gp*gq<0){const t=gp/(gp-gq);out.push([p[0]+t*(q[0]-p[0]),p[1]+t*(q[1]-p[1])]);}}return out;}
const hexagon=s=>Array.from({length:6},(_,k)=>[s*Math.cos(deg(60*k)),s*Math.sin(deg(60*k))]);

const SOLVE={
 // Build a path with 4 right turns of 60° and the rest left turns of 60°, from a hexagon with two notches cut in, and
 // check that it closes, does not cross itself and goes counterclockwise; then count its corners.
 g01(){const dirs=[0,60,0,-60,0,60,120,180,120,180,240,180,240,300],P=[[0,0]];
  dirs.forEach((d,k)=>{const len=[2,0.5,1,0.5,2,5,5,2,0.5,1,0.5,2,5,5][k],[x,y]=P[P.length-1];P.push([x+len*Math.cos(deg(d)),y+len*Math.sin(deg(d))]);});
  const end=P.pop();if(dist(end,P[0])>1e-9)return NaN;const n=P.length;
  const turn=dirs.map((d,k)=>((dirs[(k+1)%n]-d+540)%360)-180);if(!turn.every(t=>Math.abs(Math.abs(t)-60)<1e-9)||turn.filter(t=>t<0).length!==4)return NaN;
  const signed=P.reduce((s,[x,y],i)=>{const[u,v]=P[(i+1)%n];return s+x*v-u*y;},0);if(signed<=0)return NaN;
  const meet=(a,b,c,d)=>{const o=(p,q,r)=>Math.sign((q[0]-p[0])*(r[1]-p[1])-(q[1]-p[1])*(r[0]-p[0]));return o(a,b,c)*o(a,b,d)<0&&o(c,d,a)*o(c,d,b)<0;};
  for(let i=0;i<n;i++)for(let j=i+2;j<n;j++)if(!(i===0&&j===n-1)&&meet(P[i],P[(i+1)%n],P[j],P[(j+1)%n]))return NaN;
  return n;},
 // Walk the robot until it is back at the start.
 g02(){let x=0,y=0,h=0;for(let n=1;n<=1000;n++){x+=Math.cos(deg(h));y+=Math.sin(deg(h));if(Math.hypot(x,y)<1e-9)return n;h+=n%2?50:-20;}return NaN;},
 // Try every equal turn; keep the closed loops of five equal sticks that are not the pentagon, and measure the angle
 // between two sticks at a hinge.
 g03(){const found=new Set();for(let t=1;t<360;t++){let x=0,y=0,h=0;for(let k=0;k<5;k++){x+=Math.cos(deg(h));y+=Math.sin(deg(h));h+=t;}
  if(Math.hypot(x,y)<1e-9&&t!==72&&t!==288){const u=[Math.cos(0),Math.sin(0)],v=[Math.cos(deg(t)),Math.sin(deg(t))];found.add(Math.round(180-Math.acos(u[0]*v[0]+u[1]*v[1])*180/Math.PI));}}
  return found.size===1?[...found][0]:NaN;},
 g04(){const B=[0,0],C=[10,0],A=[3,8],D=[4,0],E=[A[0]+0.75*(D[0]-A[0]),A[1]+0.75*(D[1]-A[1])];if(Math.abs(area([A,B,C])-40)>1e-12)return NaN;return area([A,B,E]);},
 // Put the line on the x-axis and P at height 1; Q's height comes from triangle QBD.
 g05(){const hP=1,A=0,B=A+2*6/hP,C=B+2*10/hP,D=A+2*30/hP,hQ=2*12/(D-B);return (C-A)*hQ/2;},
 // Slide P along DE of a hexagon of area 60; the sum must be the same everywhere.
 g06(){const V=hexagon(1),k=60/area(V),[A,B,C,D,E,F]=V,vals=[0,0.25,0.5,0.75,1].map(t=>{const P=[D[0]+t*(E[0]-D[0]),D[1]+t*(E[1]-D[1])];return k*(area([P,B,C])+area([P,F,A]));});
  return vals.every(v=>Math.abs(v-vals[0])<1e-9)?vals[0]:NaN;},
 // P is on the line 2 above BC and 3 inside AB.
 g07(){const B=[-6,0],C=[6,0],A=[0,8];let lo=-6,hi=6;for(let i=0;i<200;i++){const m=(lo+hi)/2;if(lineDist([m,2],A,B)<3)lo=m;else hi=m;}const P=[(lo+hi)/2,2];return lineDist(P,A,C);},
 g08(){return area([[0,0],[2,2],[2,16],[0,18]]);},
 // Long sides 12 on y = 0 and y = 7, short sides 8 along (√15, 7); P is 3 from one long side and 4 from the other.
 g09(){const k=Math.sqrt(15),V=[[0,0],[12,0],[12+k,7],[k,7]],P=[8.5,3];if(Math.abs(dist(V[0],V[3])-8)>1e-12)return NaN;return lineDist(P,V[0],V[3])+lineDist(P,V[1],V[2]);},
 g10(){const A=[0,0],B=[9,0],C=[9,4],D=[0,4],E=[3,4],P=cross(A,E,B,D);return area([B,C,E,P]);},
 // The board passes over the two edges; find where it meets the floor.
 g11(){const e1=[0,30],e2=[40,50],x0=e1[0]-e1[1]*(e2[0]-e1[0])/(e2[1]-e1[1]);return e1[0]-x0;},
 // Shadow lengths by similar triangles, then the position where they are equal, by bisection.
 g12(){const s1=x=>1.5*x/(9-1.5),s2=x=>1.5*(16-x)/(6-1.5);let lo=0,hi=16;for(let i=0;i<200;i++){const m=(lo+hi)/2;if(s1(m)<s2(m))lo=m;else hi=m;}return (lo+hi)/2;},
 g13(){const V=hexagon(2),[A,B,C,D,E]=V,M=[(C[0]+D[0])/2,(C[1]+D[1])/2];return dist(B,cross(A,M,B,E));},
 g14(){let R=[[6,0],[0,6],[-6,0],[0,-6]];R=clip(R,([x,y])=>x-y-2);R=clip(R,([x,y])=>y-x-2);return area(R);},
 // PA² + PB² = 2PM² + AB²/2, with M the midpoint: a circle, a point or nothing.
 g15(){const A=[0,0],B=[6,8],r2=(50-dist(A,B)**2/2)/2;return Math.abs(r2)<1e-12?1:r2<0?0:Infinity;},
 g16(){const A=[0,0],C=[Math.hypot(6,8),0],[B,D]=circles(A,6,C,8);const angB=((A[0]-B[0])*(C[0]-B[0])+(A[1]-B[1])*(C[1]-B[1]));if(Math.abs(angB)>1e-9)return NaN;return dist(B,D);},
 g17(){let n=0;for(let a=1;a<60;a++)for(let b=a;a+b<60;b++){const c=60-a-b;if(c>b&&a*a+b*b===c*c)n++;}return n;},
 g18(){const A=[-5,0],B=[5,0],[C1,C2]=circles([0,0],5,A,6),C=C1[1]>0?C1:C2,D=[0,-5];if(Math.abs(dist(A,D)-dist(B,D))>1e-12)return NaN;return dist(C,D);},
 // Angle between the chords, from the clock positions.
 g19(){const at=h=>[Math.cos(deg(90-30*h)),Math.sin(deg(90-30*h))],u=[at(5)[0]-at(12)[0],at(5)[1]-at(12)[1]],v=[at(9)[0]-at(1)[0],at(9)[1]-at(1)[1]];
  const c=Math.abs(u[0]*v[0]+u[1]*v[1])/Math.hypot(...u)/Math.hypot(...v);return Math.acos(c)*180/Math.PI;},
 // Two different circles through A and B; P on line AB with PB = 4, PA = 9; tangent lengths from P, then ST.
 g20(){const P=[0,0],Bp=[0,4],Ap=[0,9],t=h=>{const O=[h,6.5],r=dist(O,Ap);if(Math.abs(dist(O,Bp)-r)>1e-12)return NaN;return Math.sqrt(dist(P,O)**2-r*r);};
  const t1=t(-2),t2=t(3.5);return Math.hypot(t1,t2);},
 // The inscribed circle, the tangent line parallel to BC above it, and the perimeter of the triangle it cuts off.
 g21(){const B=[0,0],C=[14,0],[A1,A2]=circles(B,13,C,15),A=A1[1]>0?A1:A2,a=14,b=15,c=13,s=(a+b+c)/2,I=[(a*A[0]+b*B[0]+c*C[0])/(2*s),(a*A[1]+b*B[1]+c*C[1])/(2*s)],r=I[1];
  const y=2*r,X=cross(A,B,[0,y],[1,y]),Y=cross(A,C,[0,y],[1,y]);return dist(A,X)+dist(X,Y)+dist(Y,A);},
 // The shortest route from A to the upper wall, then the lower wall, then B: light takes the shortest route.
 g22(){const A=[0,1],B=[24,3];return least(x1=>least(x2=>dist(A,[x1,4])+dist([x1,4],[x2,0])+dist([x2,0],B),0,24),0,24);},
 // Follow the beam: reflect its direction at each mirror, then measure the distance between the two lines.
 g23(){const L=[6,4],H1=[3,0];let d=[H1[0]-L[0],H1[1]-L[1]];d=[d[0],-d[1]];const t=-H1[0]/d[0],H2=[H1[0]+t*d[0],H1[1]+t*d[1]];if(H2[1]<=0)return NaN;
  const out=[-d[0],d[1]];if(Math.abs(out[0]*(L[1]-H1[1])-out[1]*(L[0]-H1[0]))>1e-9)return NaN;return lineDist(L,H2,[H2[0]+out[0],H2[1]+out[1]]);},
 // Follow the ball on the table itself, in exact fractions, for every direction (p, q) with p, q < 60 and no common
 // factor, and count the directions that drop into C after exactly 10 bounces.
 g24(){const W=2,H=1,gcd=(a,b)=>b?gcd(b,a%b):a;let n=0;
  for(let p=1;p<60;p++)for(let q=1;q<60;q++){if(gcd(p,q)!==1)continue;
   // Position as fractions over a common denominator: the ball moves (p, q) per step of 1/(p·q·2) of time.
   const D=2*p*q;let x=0,y=0,dx=p,dy=q,bounces=0,end=null;
   for(let step=0;step<100000&&!end;step++){x+=dx;y+=dy;const atX=x===0||x===W*D,atY=y===0||y===H*D;
    if(atX&&atY)end=[x/D,y/D];else if(atX){dx=-dx;bounces++;}else if(atY){dy=-dy;bounces++;}}
   if(end&&end[0]===W&&end[1]===H&&bounces===10)n++;}
  return n;}
};

// A choice as a number: "40°", "24/5", "6√2", "2 + √73", "21/2", "Infinitely many".
function value(text){
 if(text==='Infinitely many')return Infinity;
 const t=text.replace(/−/g,'-').replace(/°$/,'');
 return t.split(' + ').reduce((s,term)=>{const m=term.match(/^(-?\d+(?:\.\d+)?)?(?:√(\d+))?(?:\/(\d+))?$/);if(!m||(!m[1]&&!m[2]))throw Error('Unreadable choice '+text);
  return s+(m[1]===undefined?1:Number(m[1]))*(m[2]===undefined?1:Math.sqrt(Number(m[2])))/(m[3]===undefined?1:Number(m[3]));},0);
}
const same=(a,b)=>a===b||(Number.isFinite(a)&&Number.isFinite(b)&&Math.abs(a-b)<=1e-9*Math.max(1,Math.abs(b)));
module.exports={SOLVE,value,same};

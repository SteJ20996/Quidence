(function(root){
'use strict';
// Contest Problem Solving: the geometry bank. 24 problems written for Quidence, one unit for each of eight methods.
// Each draft was searched for in a public problem collection before it was added, and a draft that kept a found
// problem's setup and question was replaced (review/source-decisions/2026-12-03-contest-geometry-problems.json).
// The rules of the thinking bank in bank.js apply: published problems are never edited in place, and a revision gets
// a new bank version. Every figure is drawn from coordinates; every label is drawn at 12 units or more.

// ---- Drawing helpers. Figure units have y pointing up; map() turns them into picture units. ----
const svg=(w,h,body,label)=>`<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}" data-fit-labels>${body}</svg>`;
const r1=x=>Math.round(x*10)/10;
const pts=a=>a.map(([x,y])=>r1(x)+','+r1(y)).join(' ');
const poly=(a,cls='fig-edge')=>`<polygon points="${pts(a)}" class="${cls}"/>`;
const path=(a,cls='fig-edge')=>`<polyline points="${pts(a)}" class="${cls}"/>`;
const seg=(p,q,cls='fig-edge')=>`<line x1="${r1(p[0])}" y1="${r1(p[1])}" x2="${r1(q[0])}" y2="${r1(q[1])}" class="${cls}"/>`;
const dot=p=>`<circle cx="${r1(p[0])}" cy="${r1(p[1])}" r="3" class="fig-pt"/>`;
const circle=(c,r,cls='fig-soft-line')=>`<circle cx="${r1(c[0])}" cy="${r1(c[1])}" r="${r1(r)}" class="${cls}"/>`;
const text=(p,t,anchor='middle',cls='')=>`<text x="${r1(p[0])}" y="${r1(p[1])}" text-anchor="${anchor}"${cls?' class="'+cls+'"':''}>${t}</text>`;
const unit=(a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],n=Math.hypot(dx,dy)||1;return[dx/n,dy/n];};
// A label set d units from point p, away from point q (or in a direction), centred on its letters.
const away=(p,q,t,d=13)=>{const[u,v]=unit(q,p);return text([p[0]+u*d,p[1]+v*d+4.5],t);};
const toward=(p,dir,t,d=13)=>{const n=Math.hypot(dir[0],dir[1])||1;return text([p[0]+dir[0]/n*d,p[1]+dir[1]/n*d+4.5],t);};
const mid=(p,q)=>[(p[0]+q[0])/2,(p[1]+q[1])/2];
const lerp=(p,q,t)=>[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t];
// A right-angle mark at corner c of the angle between the directions to p and q.
const right=(c,p,q,s=8)=>{const u=unit(c,p),v=unit(c,q);return path([[c[0]+u[0]*s,c[1]+u[1]*s],[c[0]+(u[0]+v[0])*s,c[1]+(u[1]+v[1])*s],[c[0]+v[0]*s,c[1]+v[1]*s]],'fig-thin');};
// The foot of the perpendicular from p to the line through a and b.
const foot=(p,a,b)=>{const[u,v]=unit(a,b),t=(p[0]-a[0])*u+(p[1]-a[1])*v;return[a[0]+u*t,a[1]+v*t];};
const map=(s,ox,oy)=>([x,y])=>[ox+s*x,oy-s*y];
const deg=d=>d*Math.PI/180;

// ---- Figures ----
function turns(){
 // Part of the path along the bottom of the garden: a notch with two left and two right turns, then a left turn
 // at a corner of the garden. The rest is not drawn, so the corners cannot be counted from the figure.
 const h=Math.sqrt(3)/2,m=map(30,26,128),P=[[0,0],[2,0],[2.5,h],[3.5,h],[4,0],[6,0],[6.6,1.2*h]].map(m);
 return svg(252,176,seg(m([-0.6,0]),P[0],'fig-soft-line')+path(P,'fig-edge')+seg(P[6],m([7,2*h]),'fig-soft-line')+P.slice(1,6).map(dot).join('')+
  path([lerp(P[0],P[1],0.3),lerp(P[0],P[1],0.62)],'fig-path')+path([[lerp(P[0],P[1],0.62)[0]-6,P[0][1]-4],[lerp(P[0],P[1],0.62)[0],P[0][1]],[lerp(P[0],P[1],0.62)[0]-6,P[0][1]+4]],'fig-path')+
  text([P[1][0]-4,P[1][1]+18],'left 60°','end')+text([P[2][0]-4,P[2][1]-9],'right 60°','end')+text([P[5][0],P[5][1]+18],'left 60°')+
  text(m([3,2.4]),'garden','middle','fig-note')+text([126,170],'part of the path; every turn is 60°','middle','fig-note'),
  'Part of the path, walked with the garden on the left: straight pieces with a left turn of 60°, then a right turn of 60°, two more turns, and a left turn of 60° at a corner. The rest of the path is not shown.');
}
function robot(){
 const m=map(38,34,182);let p=[0,0],h=0;const P=[p];
 for(let k=0;k<6;k++){p=[p[0]+Math.cos(deg(h)),p[1]+Math.sin(deg(h))];P.push(p);h+=k%2===0?50:-20;}
 const Q=P.map(m);
 return svg(220,206,path(Q,'fig-path')+Q.map(dot).join('')+text([Q[0][0],Q[0][1]+17],'start')+text([Q[1][0]+8,Q[1][1]+5],'left 50°','start')+text([Q[2][0]+8,Q[2][1]+5],'right 20°','start')+
  text([212,200],'1 m each walk','end','fig-note'),
  'The robot\'s first six walks of 1 metre each, starting east, with the turns left 50° and right 20° marked at the first two corners.');
}
function star(){
 const c=[110,112],R=88,P=Array.from({length:5},(_,k)=>{const a=deg(90+144*k);return[c[0]+R*Math.cos(a),c[1]-R*Math.sin(a)];});
 return svg(220,214,poly(P)+P.map(dot).join('')+text([P[0][0],P[0][1]+30],'?')+text([110,208],'five equal sticks, equal turns','middle','fig-note'),
  'Five equal sticks joined into a closed loop that crosses itself, a five-pointed star; the angle at the top point is marked with a question mark.');
}
function cevian(){
 const m=map(40,18,168),A=m([1.6,3.6]),B=m([0,0]),C=m([5,0]),D=m([2,0]),E=m([1.9,0.9]),G=m([2.1,2.1]);
 return svg(236,190,poly([A,B,E],'fig-fill')+poly([A,B,C])+seg(A,D)+seg(B,E,'fig-thin')+[A,B,C,D,E].map(dot).join('')+
  away(A,G,'A')+away(B,G,'B')+away(C,G,'C')+text([D[0],D[1]+18],'D')+text([E[0]+11,E[1]+2],'E','start'),
  'Triangle ABC with point D on side BC and point E on segment AD; triangle ABE is shaded.');
}
function line4(){
 const m=map(6.4,14,96),X=[0,6,16,30],L=X.map(x=>m([x,0])),P=m([9,9]),Q=m([19,-6]);
 return svg(222,150,seg(m([-1,0]),m([32,0]))+L.map(p=>seg(P,p,'fig-soft-line')+seg(Q,p,'fig-soft-line')).join('')+L.map(dot).join('')+dot(P)+dot(Q)+
  ['A','B','C','D'].map((t,i)=>text([L[i][0]+(i===3?-4:4),L[i][1]-8],t,i===3?'end':'start')).join('')+text([P[0],P[1]-9],'P')+text([Q[0]+8,Q[1]+5],'Q','start'),
  'Points A, B, C and D on a line in that order, with point P above the line and point Q below it, each joined to the four points.');
}
function hexside(){
 const s=62,m=map(1,112,96),V=Array.from({length:6},(_,k)=>m([s*Math.cos(deg(60*k)),s*Math.sin(deg(60*k))])),[A,B,C,D,E,F]=V,P=lerp(D,E,0.4),O=m([0,0]);
 return svg(224,192,poly([P,B,C],'fig-fill')+poly([P,F,A],'fig-fill')+poly(V)+seg(P,B,'fig-thin')+seg(P,C,'fig-thin')+seg(P,F,'fig-thin')+seg(P,A,'fig-thin')+V.map(dot).join('')+dot(P)+
  ['A','B','C','D','E','F'].map((t,i)=>away(V[i],O,t,13)).join('')+away(P,O,'P',13),
  'Regular hexagon ABCDEF with point P on side DE; triangles PBC and PFA are shaded.');
}
function iso(){
 const m=map(15,112,150),Bf=[-6,0],Cf=[6,0],Af=[0,8],Pf=[-0.75,2],A=m(Af),B=m(Bf),C=m(Cf),P=m(Pf),G=m([0,3]);
 const f1=m([-0.75,0]),f2=m(foot(Pf,Bf,Af)),f3=m(foot(Pf,Cf,Af));
 return svg(224,176,poly([A,B,C])+seg(P,f1,'fig-path')+seg(P,f2,'fig-path')+seg(P,f3,'fig-path')+dot(P)+[A,B,C].map(dot).join('')+
  away(A,G,'A')+away(B,G,'B')+away(C,G,'C')+text([P[0]-4,P[1]-7],'P','end')+
  text([f1[0]+6,(P[1]+f1[1])/2+5],'2','start')+toward(mid(P,f2),[-0.4,-1],'3',9)+toward(mid(P,f3),[0.4,-1],'?',9)+
  away(mid(A,B),G,'10',14)+away(mid(A,C),G,'10',14)+text([mid(B,C)[0]+26,B[1]+17],'12'),
  'Triangle ABC with AB = AC = 10 and BC = 12. From point P inside, perpendiculars of length 2 to BC and 3 to AB are drawn; the perpendicular to AC is marked with a question mark.');
}
function frame(){
 const s=9,x0=50,y0=12,W=14*s,H=18*s,o=[[x0,y0],[x0+W,y0],[x0+W,y0+H],[x0,y0+H]],i=o.map(([x,y],k)=>[x+(k===0||k===3?2:-2)*s,y+(k<2?2:-2)*s]);
 return svg(230,186,poly(o,'fig-soft')+poly(i,'fig-fill')+poly(o)+poly(i)+o.map((p,k)=>seg(p,i[k])).join('')+
  text([x0+W/2,y0+H/2-4],'picture')+text([x0+W/2,i[2][1]-8],'10')+text([i[1][0]-8,y0+H/2+18],'14','end')+text([x0+W+6,y0+s+4.5],'2','start'),
  'A picture 10 wide and 14 tall inside a frame 2 wide. The frame is four trapezoids, cut at 45° at the corners.');
}
function para(){
 const m=map(11,10,112),k=Math.sqrt(15),Vf=[[0,0],[12,0],[12+k,7],[k,7]],V=Vf.map(m),Pf=[8.5,3],P=m(Pf);
 const fb=m([8.5,0]),ft=m([8.5,7]),fl=m(foot(Pf,Vf[0],Vf[3])),fr=m(foot(Pf,Vf[1],Vf[2]));
 return svg(206,136,poly(V)+seg(P,fb,'fig-path')+seg(P,ft,'fig-path')+seg(P,fl,'fig-soft-line')+seg(P,fr,'fig-soft-line')+dot(P)+
  text([P[0]+5,P[1]+20],'3','start')+text([P[0]+5,P[1]-20],'4','start')+text([P[0]-8,P[1]+14],'P','end')+
  text([mid(V[0],V[1])[0],V[0][1]+17],'12')+toward(mid(V[0],V[3]),[-1,0.2],'8',12),
  'A parallelogram with long sides 12 and short sides 8. Point P inside is 3 from one long side and 4 from the other; its distances to the short sides are dashed.');
}
function rect(){
 const m=map(20,22,104),A=m([0,0]),B=m([9,0]),C=m([9,4]),D=m([0,4]),E=m([3,4]),P=m([2.25,3]);
 return svg(226,130,poly([B,C,E,P],'fig-fill')+poly([A,B,C,D])+seg(A,E)+seg(B,D,'fig-thin')+[A,B,C,D,E,P].map(dot).join('')+
  text([A[0]-6,A[1]+14],'A','end')+text([B[0]+6,B[1]+14],'B','start')+text([C[0]+6,C[1]-4],'C','start')+text([D[0]-6,D[1]-4],'D','end')+text([E[0],E[1]-8],'E')+text([P[0]-6,P[1]+12],'P','end')+
  text([mid(A,B)[0],A[1]+17],'9')+text([A[0]-8,mid(A,D)[1]+4],'4','end')+text([mid(D,E)[0],D[1]-8],'3'),
  'Rectangle ABCD with AB = 9 and AD = 4. E is on CD with DE = 3; AE crosses diagonal BD at P, and quadrilateral BCEP is shaded.');
}
function crates(){
 const m=map(1.4,12,104),F=[0,0];
 return svg(232,130,seg(m([-6,0]),m([156,0]),'fig-thin')+poly([m([60,0]),m([90,0]),m([90,30]),m([60,30])],'fig-soft')+poly([m([100,0]),m([140,0]),m([140,50]),m([100,50])],'fig-soft')+
  seg(m(F),m([124,62]),'fig-path')+dot(m([60,30]))+dot(m([100,50]))+dot(m(F))+
  text(m([75,12]),'30 cm')+text(m([120,22]),'50 cm')+seg(m([60,-8]),m([100,-8]),'fig-thin')+text(m([80,-17]),'40 cm')+seg(m([0,-8]),m([60,-8]),'fig-soft-line')+text(m([30,-17]),'?'),
  'A straight board from the floor touches the top edge of a 30 cm crate and then of a 50 cm crate. The two edges are 40 cm apart along the floor; the distance from the board\'s end to the shorter crate is marked with a question mark.');
}
function lamps(){
 const m=map(12,16,128),L1=m([0,9]),L2=m([16,6]),x=6,s1=x/5,s2=(16-x)/3,head=m([x,1.5]);
 return svg(226,162,seg(m([-1,0]),m([17,0]),'fig-thin')+seg(m([0,0]),L1,'fig-edge')+seg(m([16,0]),L2,'fig-edge')+seg(m([x,0]),head,'fig-edge')+
  seg(L1,m([x+s1,0]),'fig-soft-line')+seg(L2,m([x-s2,0]),'fig-soft-line')+seg(m([x,0]),m([x+s1,0]),'fig-path')+seg(m([x,0]),m([x-s2,0]),'fig-path')+dot(L1)+dot(L2)+dot(head)+
  text([L1[0]+6,L1[1]+4],'9 m','start')+text([L2[0]-6,L2[1]+4],'6 m','end')+text([head[0]+6,head[1]-6],'1.5 m','start')+seg(m([0,-1.2]),m([16,-1.2]),'fig-thin')+text(m([8,-2.3]),'16 m'),
  'Two lamps 9 m and 6 m tall, 16 m apart. A person 1.5 m tall stands between them and casts one shadow from each lamp.');
}
function hexline(){
 const s=40,r3=Math.sqrt(3),m=map(s,112,92),Vf=[[2,0],[1,r3],[-1,r3],[-2,0],[-1,-r3],[1,-r3]],V=Vf.map(m),[A,B,C,D,E,F]=V,M=mid(C,D),P=m([0.25,r3/4]),O=m([0,0]);
 return svg(224,184,poly(V)+seg(A,M)+seg(B,E,'fig-thin')+V.map(dot).join('')+dot(M)+dot(P)+
  ['A','B','C','D','E','F'].map((t,i)=>away(V[i],O,t,13)).join('')+away(M,O,'M',13)+text([P[0]+7,P[1]-6],'P','start'),
  'Regular hexagon ABCDEF with sides 2. M is the midpoint of CD; segment AM crosses diagonal BE at P.');
}
function diamond(){
 // Each dashed line is named at its upper end, where the two are furthest from the square.
 const m=map(12,112,104),k=8.4,lo=m([k,k-2]),hi=m([5.6,7.6]);
 return svg(286,208,seg(m([-k,0]),m([k,0]),'fig-thin')+seg(m([0,-k]),m([0,k]),'fig-thin')+poly([[6,0],[0,6],[-6,0],[0,-6]].map(m))+
  seg(m([-k+2,-k]),lo,'fig-soft-line')+seg(m([-k,-k+2]),hi,'fig-soft-line')+
  text([m([6,0])[0]+3,m([6,0])[1]+15],'6','start')+text([m([0,6])[0]+6,m([0,6])[1]-2],'6','start')+text([m([-6,0])[0]-3,m([-6,0])[1]+15],'−6','end')+text([m([0,-6])[0]+6,m([0,-6])[1]+12],'−6','start')+
  text([hi[0]+5,hi[1]+5],'y = x + 2','start','fig-note')+text([lo[0]+5,lo[1]+5],'y = x − 2','start','fig-note'),
  'The square |x| + |y| ≤ 6, standing on a corner, and the dashed lines y = x + 2 and y = x − 2.');
}
function twopts(){
 const m=map(16,40,160);let g='';
 for(let i=0;i<=8;i++)g+=seg(m([i,0]),m([i,9]),'fig-grid');for(let j=0;j<=9;j++)g+=seg(m([0,j]),m([8,j]),'fig-grid');
 return svg(196,190,g+seg(m([0,0]),m([8.6,0]),'fig-thin')+seg(m([0,0]),m([0,9.6]),'fig-thin')+dot(m([0,0]))+dot(m([6,8]))+
  text([m([0,0])[0]-6,m([0,0])[1]+15],'A (0, 0)','start')+text([m([6,8])[0]-7,m([6,8])[1]-7],'B (6, 8)','end'),
  'A coordinate grid with A at (0, 0) and B at (6, 8).');
}
function kite(){
 const m=map(15,34,103),A=m([0,0]),C=m([10,0]),B=m([3.6,4.8]),D=m([3.6,-4.8]),O=m([4,0]);
 return svg(224,206,poly([A,B,C,D])+seg(B,D,'fig-soft-line')+right(B,A,C)+right(D,A,C)+[A,B,C,D].map(dot).join('')+
  away(A,O,'A')+away(B,O,'B')+away(C,O,'C')+away(D,O,'D')+away(mid(A,B),O,'6',11)+away(mid(A,D),O,'6',11)+away(mid(B,C),O,'8',11)+away(mid(C,D),O,'8',11),
  'Quadrilateral ABCD with AB = AD = 6, CB = CD = 8 and right angles at B and D. Diagonal BD is dashed.');
}
function rope(){
 const c=[110,98],R=74;let g=circle(c,R,'fig-thin');
 for(let k=0;k<60;k++){const a=2*Math.PI*k/60;g+=`<circle cx="${r1(c[0]+R*Math.cos(a))}" cy="${r1(c[1]+R*Math.sin(a))}" r="2.4" class="fig-pt"/>`;}
 return svg(220,200,g+text([c[0],c[1]-2],'60 knots')+text([c[0],c[1]+16],'1 m apart','middle','fig-note'),'A closed loop of rope with 60 knots spaced evenly around it.');
}
function semi(){
 const m=map(17,112,100),A=m([-5,0]),B=m([5,0]),C=m([-1.4,4.8]),D=m([0,-5]),O=m([0,0]);
 return svg(224,212,circle(O,5*17)+seg(A,B)+path([A,C,B])+path([A,D,B])+seg(C,D,'fig-soft-line')+right(C,A,B)+right(D,A,B)+[A,B,C,D].map(dot).join('')+
  away(A,O,'A')+away(B,O,'B')+away(C,O,'C')+away(D,O,'D')+toward(mid(A,C),[-0.9,-0.6],'6',10)+text([mid(A,B)[0]+30,A[1]-6],'10'),
  'Segment AB of length 10 with right triangles ACB and ADB on opposite sides of it, both on the circle with diameter AB. AC = 6 and AD = BD. Segment CD is dashed.');
}
function clock(){
 const c=[110,104],R=84,at=h=>{const a=deg(90-30*h);return[c[0]+R*Math.cos(a),c[1]-R*Math.sin(a)];};let g=circle(c,R,'fig-thin');
 for(let h=1;h<=12;h++){const a=deg(90-30*h);g+=dot(at(h))+text([c[0]+(R-17)*Math.cos(a),c[1]-(R-17)*Math.sin(a)+4.5],String(h));}
 return svg(220,208,g+seg(at(12),at(5),'fig-path')+seg(at(1),at(9),'fig-path'),'A clock face with a segment from 12 to 5 and a segment from 1 to 9, crossing inside.');
}
function twocircles(){
 const m=map(16,112,184),P=[0,0],Bf=[0,4],Af=[0,9],r=Math.sqrt(10.25),O1=[-2,6.5],O2=[2,6.5],tl=t=>[6*Math.cos(t),6*Math.sin(t)];
 const tan=(O,sgn)=>{const d=Math.hypot(...O),base=Math.atan2(O[1],O[0]),off=Math.asin(r/d);return tl(base+sgn*off);},S=tan(O1,1),T=tan(O2,-1);
 return svg(224,200,circle(m(O1),r*16,'fig-thin')+circle(m(O2),r*16,'fig-thin')+seg(m(P),m(Af),'fig-soft-line')+seg(m(P),m(S))+seg(m(P),m(T))+right(m(P),m(S),m(T),9)+
  [P,Bf,Af,S,T].map(p=>dot(m(p))).join('')+text([m(P)[0],m(P)[1]+16],'P')+text([m(Bf)[0]+7,m(Bf)[1]+14],'B','start')+text([m(Af)[0],m(Af)[1]-8],'A')+text([m(S)[0]-8,m(S)[1]+2],'S','end')+text([m(T)[0]+8,m(T)[1]+2],'T','start'),
  'Two circles crossing at A and B. P is on line AB, below B. PS is tangent to the left circle and PT to the right one, at a right angle.');
}
function incircle(){
 const m=map(13,18,174),A=m([5,12]),B=m([0,0]),C=m([14,0]),X=m([10/3,8]),Y=m([8,8]),I=m([6,4]);
 return svg(224,196,poly([A,B,C])+circle(I,4*13,'fig-thin')+seg(X,Y,'fig-path')+[A,B,C,X,Y].map(dot).join('')+
  text([A[0],A[1]-8],'A')+text([B[0]-6,B[1]+14],'B','end')+text([C[0]+6,C[1]+14],'C','start')+text([X[0]-8,X[1]-2],'X','end')+text([Y[0]+8,Y[1]-2],'Y','start')+
  toward(mid(A,B),[-1,0.35],'13',13)+toward(mid(A,C),[1,0.5],'15',13)+text([mid(B,C)[0],B[1]+17],'14'),
  'Triangle ABC with AB = 13, BC = 14 and CA = 15, its inscribed circle, and a tangent line to the circle parallel to BC that crosses AB at X and AC at Y.');
}
function corridor(){
 const sx=7.2,sy=17,m=([x,y])=>[48+sx*x,96-sy*y],A=m([0,1]),B=m([24,3]),H1=m([7.2,4]),H2=m([16.8,0]);
 return svg(236,128,seg(m([-0.8,4]),m([25,4]),'fig-wall')+seg(m([-0.8,0]),m([25,0]),'fig-wall')+path([A,H1,H2,B],'fig-path')+[A,B].map(dot).join('')+
  text([A[0]-7,A[1]+5],'A','end')+text([B[0]-8,B[1]+14],'B','end')+seg([12,m([0,4])[1]],[12,m([0,0])[1]],'fig-thin')+text([16,m([0,2])[1]+4.5],'4 m','start')+
  text([m([12,0])[0],m([0,0])[1]+21],'24 m along the corridor','middle','fig-note'),
  'A corridor 4 m wide between two walls. A ball starts at A, 1 m above the lower wall, bounces off the upper wall, then the lower wall, and stops at B, 3 m above the lower wall and 24 m along.');
}
function corner(){
 const m=map(20,30,178),P=m([6,4]),H1=m([3,0]),H2=m([0,4]),Out=m([3,8]);
 return svg(200,200,seg(m([0,0]),m([8,0]),'fig-wall')+seg(m([0,0]),m([0,8.4]),'fig-wall')+path([P,H1,H2,Out],'fig-path')+[P,H1,H2].map(dot).join('')+
  text([P[0]+7,P[1]+4],'(6, 4)','start')+text([H1[0],H1[1]+17],'(3, 0)')+text([H2[0]+7,H2[1]+12],'(0, 4)','start')+text([m([0,0])[0]-6,m([0,0])[1]+15],'0','end')+
  text([m([7,0])[0],m([7,0])[1]+17],'mirror')+text([m([0,7.4])[0]+8,m([0,7.4])[1]],'mirror','start'),
  'Two mirrors along the positive x-axis and y-axis. A beam from (6, 4) hits the x-axis mirror at (3, 0), then the y-axis mirror at (0, 4), and leaves.');
}
function table(){
 // The 2 m by 1 m table, pockets at the corners, and one path from A that bounces twice and drops into C.
 const m=map(90,24,124),A=m([0,0]),B=m([2,0]),C=m([2,1]),D=m([0,1]);
 const pocket=p=>circle(p,6,'fig-thin');
 return svg(248,172,poly([A,B,C,D],'fig-soft')+poly([A,B,C,D])+[A,B,C,D].map(pocket).join('')+path([A,m([2/3,1]),m([4/3,0]),C],'fig-path')+
  text([A[0]-8,A[1]+16],'A','end')+text([B[0]+8,B[1]+16],'B','start')+text([C[0]+8,C[1]-4],'C','start')+text([D[0]-8,D[1]-4],'D','end')+
  text([m([1,0])[0],A[1]+20],'2 m')+text([C[0]+10,m([0,0.5])[1]+4],'1 m','start')+text([124,166],'a path with 2 bounces','middle','fig-note'),
  'A 2 m by 1 m billiard table with pockets at its corners A, B, C and D, with C opposite A. A path from A bounces off the top side, then the bottom side, and drops into C: an example with 2 bounces.');
}
const FIGURES={'geo-turns':turns,'geo-robot':robot,'geo-star':star,'geo-cevian':cevian,'geo-line4':line4,'geo-hexside':hexside,'geo-iso':iso,'geo-frame':frame,'geo-para':para,
 'geo-rect':rect,'geo-crates':crates,'geo-lamps':lamps,'geo-hexline':hexline,'geo-diamond':diamond,'geo-twopts':twopts,'geo-kite':kite,'geo-rope':rope,'geo-semi':semi,
 'geo-clock':clock,'geo-twocircles':twocircles,'geo-incircle':incircle,'geo-corridor':corridor,'geo-corner':corner,'geo-table':table};

const GEOMETRY={
 id:'geometry',version:'contest-geometry-1',title:'Geometry problems',
 lead:'Contest geometry rewards a good first move: add up the turns, compare areas that share a height, find similar triangles, put the figure on coordinates, or unfold a bent path into a straight one. These 24 problems in 8 units go from easy to hard, and each has a figure.',
 tiers:[
  {id:'A',title:'Tier A',like:'like contest problems 1–10',lead:'Warm-up ideas: angles from turning, and areas from bases and heights. Before you compute, ask what stays the same.'},
  {id:'B',title:'Tier B',like:'like contest problems 11–20',lead:'Middle problems: similar triangles, coordinates and right triangles. First decide which triangle to use, or where to put the axes.'},
  {id:'C',title:'Tier C',like:'like contest problems 21–25',lead:'Hard problems: circles, and paths that bounce. Use the circle\'s equal lengths and angles, or reflect the picture so that a bent path becomes straight.'}],
 units:[
  {id:'turning',tier:'A',title:'Turning: add up the turns',problems:['g01','g02','g03'],think:[
   'Walk around a polygon. At each corner you turn by 180° minus the inside angle. Once around a loop that does not cross itself, the turns add up to 360°.',
   'Count left turns as positive and right turns as negative. A right turn on a counterclockwise walk is a corner that points into the shape, with an inside angle over 180°.',
   'A path that comes back facing the way it started has turned a whole number of full turns. A five-pointed star turns twice, 720°, before it closes.']},
  {id:'height',tier:'A',title:'Same height: compare areas by their bases',problems:['g04','g05','g06'],think:[
   'Triangles with the same height have areas in the ratio of their bases. Triangles with the same base have areas in the ratio of their heights.',
   'All triangles with one apex and their bases on one line share a height, so a ratio of their areas is a ratio of lengths.',
   'When a point slides along a line, a triangle with a fixed base changes area evenly. Check the two ends, and the middle follows.']},
  {id:'twoways',tier:'A',title:'Area two ways: write one area twice',problems:['g07','g08','g09'],think:[
   'Cut one area into pieces in two different ways, write it both ways, and set the two equal.',
   'From a point inside a polygon, triangles to the sides fill it: the area is the sum of side × distance ÷ 2.',
   'An unknown length often appears in only one of the two expressions, so it is easy to solve for.']},
  {id:'similar',tier:'B',title:'Similar triangles: match the angles, then scale',problems:['g10','g11','g12'],think:[
   'Parallel lines make equal angles, and so similar triangles. Look for an X shape, or a small triangle inside a larger one.',
   'Match the vertices in order before you write a ratio. Lengths scale by the ratio; areas scale by its square.',
   'Light and shadows, boards and slopes: a straight line rises the same amount for every step along, everywhere.']},
  {id:'coordinates',tier:'B',title:'Coordinates: put the figure on a grid',problems:['g13','g14','g15'],think:[
   'Put the figure where the numbers are small: a vertex or the centre at the origin, a side or a line of symmetry on an axis.',
   'Lengths, midpoints and crossing points become arithmetic. A line through the origin is y = mx.',
   'An equation for a set of points often turns out to be a line, a circle or a single point. Complete the square to see which.']},
  {id:'right',tier:'B',title:'Right triangles: find the right angle, then use Pythagoras',problems:['g16','g17','g18'],think:[
   'Look for right angles, including the angle in a semicircle and the angle between a radius and a tangent.',
   'Know the families 3-4-5, 5-12-13 and 8-15-17, and their multiples.',
   'The area gives the height to the hypotenuse: with legs a and b and hypotenuse c, that height is ab ÷ c.']},
  {id:'circles',tier:'C',title:'Circles: equal arcs, equal angles, equal products',problems:['g19','g20','g21'],think:[
   'An inscribed angle is half its arc. Two chords that cross make an angle of half the sum of the two arcs they cut off.',
   'The two tangents from a point are equal. PA × PB is the same for every line from P through a circle, and equals the tangent length squared.',
   'From the vertices of a triangle, the tangent lengths to its inscribed circle are s − a, s − b and s − c, where s is half the perimeter.']},
  {id:'reflect',tier:'C',title:'Reflect and unfold: make a bent path straight',problems:['g22','g23','g24'],think:[
   'A ball or a ray of light leaves a wall at the angle it arrives. Reflect the rest of the picture in the wall, and the path goes straight on.',
   'Reflect once for each bounce, in the order the walls are hit. The bent path is as long as one straight segment, and on a rectangular table the copies make a grid.',
   'Two reflections in lines that meet turn the picture through twice the angle between them; in perpendicular lines, a half turn.']}],
 problems:{
  g01:{n:1,kind:'example',unit:'turning',title:'Sixty degrees either way',figure:'geo-turns',
   text:'A path around a garden is made of straight pieces and never crosses itself. Leo walks once around it counterclockwise, with the garden on his left, and comes back to his starting point facing the way he started. At every corner he turns by exactly 60°, either left or right, and he turns right at exactly 4 of the corners. How many corners does the path have?',
   choices:['6','10','12','14','20'],answer:'D',
   steps:[['Notice','Once around a loop that does not cross itself, the turns add up to one full turn, 360°. Count each left turn as +60° and each right turn as −60°.'],
    ['Work it out','With L left turns and 4 right turns, 60L − 60 × 4 = 360. So L − 4 = 6, and L = 10.'],
    ['Finish','Every corner is a turn, so the path has 10 + 4 = 14 corners.'],
    ['Check','At a left turn the inside angle is 180° − 60° = 120°, and at a right turn it is 180° + 60° = 240°. Then 10 × 120° + 4 × 240° = 2160°, the angle sum of a 14-sided polygon, (14 − 2) × 180° ✓.']],
   trap:'10 (B) counts only the left turns. 6 (A) is the regular hexagon, which forgets that each right turn has to be made up by one more left turn. 20 (E) takes the turns to add up to 720°, as for a star, but a loop that does not cross itself turns once around.',
   takeaway:'Signed turns add up to 360° once around a simple loop, whatever its shape. Every right turn costs one extra left turn.'},
  g02:{n:2,kind:'practice',unit:'turning',title:'Left 50, right 20',figure:'geo-robot',
   text:'A robot starts at a point, facing east. It walks 1 metre, turns left by 50°, walks 1 metre, turns right by 20°, and then repeats these four moves again and again. After how many 1-metre walks is it back at its starting point for the first time?',
   choices:['7','12','18','24','36'],answer:'D',
   hint:'How much does the robot turn in one round of four moves? How do the rounds fit together?',
   steps:[['Notice','Group the moves in rounds of four: walk, left 50°, walk, right 20°. Each round turns the robot 50° − 20° = 30° to the left, so each round\'s two walks are the round before, turned by 30°.'],
    ['Work it out','Call the displacement of one round v; it is about 1.8 m long. The rounds add v, then v turned by 30°, by 60°, and so on: the robot walks around a regular 12-sided polygon with sides v. It first closes after 12 rounds, which is 24 walks.'],
    ['Check','Could it pass the start in the middle of a round? After each whole round it is at a corner of that polygon, and every corner except the start is at least one side, about 1.8 m, away from it. One walk of 1 m cannot close that gap ✓.']],
   trap:'12 (B) counts rounds, but each round has two walks. 18 (C) uses only the right turn, 360 ÷ 20.',
   takeaway:'Group repeated moves into rounds. If every round turns by the same angle, the rounds walk around a regular polygon.'},
  g03:{n:3,kind:'practice',unit:'turning',title:'Five sticks, one bend',figure:'geo-star',
   text:'Five equal sticks are joined end to end by hinges into a closed loop that lies flat. At every hinge the loop turns by the same angle in the same direction, and the loop is not a regular pentagon. What is the angle between the two sticks at each hinge?',
   choices:['36°','60°','72°','108°','144°'],answer:'A',
   hint:'Call the turn at each hinge t. After five turns the loop faces the way it started. How many full turns can 5t be?',
   steps:[['Notice','After the fifth hinge the loop is back at its start, facing the same way, so the five equal turns add up to a whole number of full turns: 5t = 360°, 720°, …'],
    ['Work it out','5t = 360° gives t = 72°, the regular pentagon, which is ruled out. 5t = 720° gives t = 144°: the loop goes around twice, as a five-pointed star. Larger multiples give turns of 216° and 288°, which are the same two shapes turning the other way.'],
    ['Finish','The angle between the two sticks at a hinge is 180° − 144° = 36°.'],
    ['Check','The five points of the star add up to 5 × 36° = 180°, the angle sum of the points of every five-pointed star ✓.']],
   trap:'72° (C) is the turn of a regular pentagon, and 108° (D) is its inside angle. 144° (E) is the star\'s turn, not the angle at its points.',
   takeaway:'A star closes after going around twice: its turns add up to 720°, not 360°.'},
  g04:{n:4,kind:'example',unit:'height',title:'A point on a segment from a corner',figure:'geo-cevian',
   text:'Triangle ABC has area 40. Point D is on side BC with BD : DC = 2 : 3, and point E is on segment AD with AE : ED = 3 : 1. What is the area of triangle ABE?',
   choices:['4','12','16','24','30'],answer:'B',
   steps:[['Notice','Triangles ABD and ADC have the same height, from A to line BC, so their areas are in the ratio of their bases, BD : DC = 2 : 3.'],
    ['Work it out','So the area of ABD is 2/5 of 40, which is 16.'],
    ['Again','Triangles ABE and EBD have the same height, from B to line AD, so their areas are in the ratio AE : ED = 3 : 1. The area of ABE is 3/4 of 16, which is 12.'],
    ['Check','The other piece, EBD, has area 4, and 12 + 4 = 16, the area of ABD ✓.']],
   trap:'16 (C) stops at triangle ABD. 4 (A) is the piece EBD, next to D instead of A. 24 (D) uses DC instead of BD.',
   takeaway:'Triangles that share a height have areas in the ratio of their bases. Chain the ratios one triangle at a time.'},
  g05:{n:5,kind:'practice',unit:'height',title:'Four points on a line',figure:'geo-line4',
   text:'Points A, B, C and D lie on a line in that order. Point P is not on the line, and triangles PAB, PBC and PAD have areas 6, 10 and 30. Point Q is another point off the line, and triangle QBD has area 12. What is the area of triangle QAC?',
   choices:['24/5','6','8','12','16'],answer:'C',
   hint:'All of P\'s triangles share one height, so their areas give the lengths AB, BC and CD up to one scale. Then do the same for Q.',
   steps:[['Notice','Every triangle with apex P and its base on the line has the same height, so its area is proportional to its base: AB : BC : AD = 6 : 10 : 30.'],
    ['Work it out','Measure the line in these units: AB = 6, BC = 10 and CD = 30 − 6 − 10 = 14. Then BD = 10 + 14 = 24 and AC = 6 + 10 = 16.'],
    ['Finish','Q\'s triangles also share one height, so the area of QAC is 12 × 16/24 = 8.'],
    ['Check','For Q, each unit of length gives 12 ÷ 24 = 1/2 of area, so all of AD gives 15, and QAC gives 16 × 1/2 = 8 ✓.']],
   trap:'24/5 (A) takes BD to be BC + AD = 40 units instead of BC + CD. 12 (D) assumes that QAC has the same area as QBD.',
   takeaway:'Triangles with one apex and their bases on one line turn areas into lengths, and lengths back into areas.'},
  g06:{n:6,kind:'practice',unit:'height',title:'A point on a side of a hexagon',figure:'geo-hexside',
   text:'Regular hexagon ABCDEF has area 60. Point P is on side DE. What is the sum of the areas of triangles PBC and PFA?',
   choices:['10','15','20','25','30'],answer:'E',
   hint:'As P slides from D to E, how does each area change? Find the sum with P at D, and again with P at E.',
   steps:[['Notice','As P slides along DE, its distances from line BC and from line FA change evenly, so each area changes evenly, and so does their sum. If the sum is the same at D and at E, it is the same everywhere between.'],
    ['Work it out','Cut the hexagon into 6 equilateral triangles of area 10 around its centre. With P at D, triangle DBC is half of the rhombus made of two of them, so it has area 10. Triangle DFA is the half-hexagon ADEF without triangle DEF: 30 − 10 = 20. The sum is 30.'],
    ['Check the other end','With P at E, the same reasons give triangle EFA area 10 and triangle EBC area 30 − 10 = 20. The sum is 30 again.'],
    ['Finish','The sum is 30 at both ends of DE and changes evenly in between, so it is 30 for every P on DE: half the hexagon.']],
   trap:'10 (A) and 20 (C) are the two triangles on their own, with P at an end of DE. 15 (B) is a quarter of the hexagon.',
   takeaway:'An area with a fixed base changes evenly as the third point slides along a line. If the two ends agree, so does everything between.'},
  g07:{n:7,kind:'example',unit:'twoways',title:'Distances to three sides',figure:'geo-iso',
   text:'Triangle ABC has AB = AC = 10 and BC = 12. Point P is inside the triangle, 2 away from side BC and 3 away from side AB. How far is P from side AC?',
   choices:['3','7/2','4','21/5','5'],answer:'D',
   steps:[['Notice','Joining P to A, B and C cuts the triangle into three triangles, one on each side, whose heights are P\'s distances from the sides.'],
    ['Plan','So the area can be written in two ways. The height from A to BC is √(10² − 6²) = 8, so the area is 12 × 8 ÷ 2 = 48. With x the distance from P to AC, the three pieces have areas 12 × 2 ÷ 2, 10 × 3 ÷ 2 and 10 × x ÷ 2.'],
    ['Work it out','12 + 15 + 5x = 48, so 5x = 21 and x = 21/5.'],
    ['Check','Each distance is weighted by its side: 12 × 2 + 10 × 3 + 10 × 21/5 = 24 + 30 + 42 = 96, which is twice the area ✓.']],
   trap:'3 (A) assumes the three distances add up to the height, 8, which is true only when all three sides are equal. 7/2 (B) divides by 12, the base, instead of 10.',
   takeaway:'Write one area twice: as a whole, and as pieces with P\'s distances as heights. Each distance is weighted by its side.'},
  g08:{n:8,kind:'practice',unit:'twoways',title:'A frame with mitred corners',figure:'geo-frame',
   text:'A picture 10 cm wide and 14 cm tall has a frame 2 cm wide all around it. The frame is made of four pieces, cut at 45° at the corners, so each piece is a trapezoid. What is the area of one of the two longer pieces, in square centimetres?',
   choices:['28','32','36','48','56'],answer:'B',
   hint:'A longer piece runs along the 14 cm side of the picture. How long is its outer edge?',
   steps:[['Notice','The frame is 2 cm wide, so the outside is 14 cm by 18 cm. A longer piece is a trapezoid whose parallel sides are its inner edge, 14, and its outer edge, 18, and whose height is 2.'],
    ['Work it out','Its area is (14 + 18) ÷ 2 × 2 = 32.'],
    ['Check','Find the frame\'s area another way: outside minus inside is 14 × 18 − 10 × 14 = 252 − 140 = 112. Each shorter piece is (10 + 14) ÷ 2 × 2 = 24, and 2 × 32 + 2 × 24 = 112 ✓.']],
   trap:'28 (A) shares the frame\'s 112 square centimetres equally among the four pieces, but the longer pieces are bigger. 36 (C) uses the outer edge alone, 18 × 2.',
   takeaway:'Check an area by computing it a second way: the whole minus the hole must equal the sum of the pieces.'},
  g09:{n:9,kind:'practice',unit:'twoways',title:'Inside a parallelogram',figure:'geo-para',
   text:'A parallelogram has sides 8 and 12. Point P inside it is 3 away from one of the long sides and 4 away from the other. What is the sum of P\'s distances from the two short sides?',
   choices:['14/3','6','7','9','21/2'],answer:'E',
   hint:'How far apart are the two long sides? Then write the area of the parallelogram in two ways.',
   steps:[['Notice','P lies between the long sides, so they are 3 + 4 = 7 apart, and the area is 12 × 7 = 84.'],
    ['Work it out','The same area is a short side times the distance between the two short sides: 8 × h = 84, so h = 21/2. P lies between the short sides, so its distances to them add up to h = 21/2.'],
    ['Check','Area two ways again, from P: the triangles from P to the four sides have areas 12 × 3 ÷ 2 + 12 × 4 ÷ 2 + 8 × 21/2 ÷ 2 = 18 + 24 + 42 = 84 ✓.']],
   trap:'14/3 (A) = 7 × 8/12 turns the ratio of the sides upside down. 7 (C) assumes both pairs of sides are the same distance apart.',
   takeaway:'In a parallelogram, a side times the distance to the opposite side is the same for both pairs of sides: it is the area.'},
  g10:{n:10,kind:'example',unit:'similar',title:'A diagonal and a slant',figure:'geo-rect',
   text:'Rectangle ABCD has AB = 9 and AD = 4. Point E is on side CD with DE = 3. Segment AE crosses diagonal BD at P. What is the area of quadrilateral BCEP?',
   choices:['27/2','15','33/2','18','39/2'],answer:'C',
   steps:[['Notice','DE is parallel to AB, so triangles PDE and PBA have the same angles: they are similar, with scale DE : AB = 3 : 9 = 1 : 3.'],
    ['Plan','BCEP is triangle BCD with triangle PDE taken away. Triangle BCD is half the rectangle, so its area is 18.'],
    ['Work it out','The heights of the two similar triangles from P are in the ratio 1 : 3 and add up to AD = 4, so P is 1 away from DC. Triangle PDE has area 3 × 1 ÷ 2 = 3/2, and BCEP has area 18 − 3/2 = 33/2.'],
    ['Check','With A = (0, 0), B = (9, 0), D = (0, 4) and E = (3, 4), P is a quarter of the way from D to B, at (9/4, 3). The shoelace formula for B, C, E, P gives (36 + 24 + 0 − 27) ÷ 2 = 33/2 ✓.']],
   trap:'18 (D) is triangle BCD, before PDE is taken away. 15 (B) takes away 3 instead of 3/2. 27/2 (A) gives triangle PDE a height of 3.',
   takeaway:'Parallel lines make similar triangles. Their heights are in the same ratio as their sides, which locates the crossing point.'},
  g11:{n:11,kind:'practice',unit:'similar',title:'A board over two crates',figure:'geo-crates',
   text:'Two crates stand on a floor, one 30 cm tall and one 50 cm tall. A straight board rests with one end on the floor and touches the top edge of each crate, as in the figure. The two edges it touches are 40 cm apart along the floor. How far along the floor is the end of the board from the shorter crate?',
   choices:['20','40','50','60','100'],answer:'D',
   hint:'The board is straight, so it rises the same amount for every centimetre along the floor. How much does it rise over the 40 cm between the crates?',
   steps:[['Notice','The board, the floor and the crates\' sides make similar right triangles, all with their corner at the end of the board: the rise over the run is the same for each.'],
    ['Work it out','Between the two edges the board rises 50 − 30 = 20 cm over 40 cm, 1/2 cm for every centimetre. To rise the first 30 cm from the floor it needs 30 ÷ 1/2 = 60 cm.'],
    ['Check','From the end of the board to the taller crate is 60 + 40 = 100 cm along the floor, for a rise of 50 cm: again 1/2 ✓.']],
   trap:'100 (E) measures to the taller crate. 20 (A) is the difference in height, not a distance along the floor.',
   takeaway:'A straight line has one slope. Read it where you know both the rise and the run, then use it where you do not.'},
  g12:{n:12,kind:'practice',unit:'similar',title:'Two lamps, two shadows',figure:'geo-lamps',
   text:'Two street lamps, 9 m and 6 m tall, stand 16 m apart. A person 1.5 m tall stands between them, on the line joining their feet, and casts two shadows, one from each lamp. How far from the taller lamp must the person stand for the two shadows to be the same length?',
   choices:['32/5','8','9','48/5','10'],answer:'E',
   hint:'For one lamp, compare the big triangle (lamp to shadow tip) with the small one (person to shadow tip). How long is the shadow when the person is x from that lamp?',
   steps:[['Notice','For each lamp, the lamp and the person stand upright, and the ray over the person\'s head ends at the tip of the shadow, so two similar triangles share that tip.'],
    ['Work it out','For the 9 m lamp, a shadow s with the person x from the lamp satisfies s ÷ 1.5 = (x + s) ÷ 9, so 7.5s = 1.5x and s = x/5. For the 6 m lamp, 16 − x away, 4.5s = 1.5(16 − x), so s = (16 − x)/3.'],
    ['Finish','x/5 = (16 − x)/3 gives 3x = 80 − 5x, so x = 10 m. Each shadow is then 2 m long.'],
    ['Check','For the 6 m lamp, 6 m away: (6 + 2) ÷ 6 = 4/3 and 2 ÷ 1.5 = 4/3, so the triangles match ✓.']],
   trap:'8 (B) puts the person halfway. 48/5 (D) splits the 16 m in the ratio of the heights, 9 : 6, and 32/5 (A) splits it the other way.',
   takeaway:'Shadow problems are similar triangles that share the tip of the shadow. Write each shadow in terms of the position, then compare.'},
  g13:{n:13,kind:'example',unit:'coordinates',title:'A line across a hexagon',figure:'geo-hexline',
   text:'Regular hexagon ABCDEF has sides of length 2. M is the midpoint of side CD. Segment AM crosses diagonal BE at P. What is the length BP?',
   choices:['3/2','8/5','5/3','√3','2'],answer:'A',
   steps:[['Plan','Put the centre at the origin with A = (2, 0). Going around, B = (1, √3), C = (−1, √3), D = (−2, 0) and E = (−1, −√3). Then M = (−3/2, √3/2).'],
    ['Work it out','Diagonal BE passes through the centre, so it is the line y = √3x. The points of AM are (2 − 7t/2, √3t/2) for t from 0 to 1.'],
    ['Solve','On BE: √3t/2 = √3(2 − 7t/2), so t/2 = 2 − 7t/2, 4t = 2 and t = 1/2. So P = (1/4, √3/4).'],
    ['Finish','BP = √((1 − 1/4)² + (√3 − √3/4)²) = √(9/16 + 27/16) = √(36/16) = 3/2.'],
    ['Check','BE has length 4, so P is 3/8 of the way from B to E. It lies between B and the centre, which is 2 from B ✓.']],
   trap:'2 (E) puts P at the centre of the hexagon. √3 (D) is the distance from the centre to a side, not from B.',
   takeaway:'Put a symmetric figure on coordinates with its centre at the origin. A line through the centre is y = mx, and the rest is arithmetic.'},
  g14:{n:14,kind:'practice',unit:'coordinates',title:'A strip across a square',figure:'geo-diamond',
   text:'What is the area of the region of points (x, y) with |x| + |y| ≤ 6 and |x − y| ≤ 2?',
   choices:['24','24√2','36','48','72'],answer:'A',
   hint:'The first condition is a square standing on a corner; the second is a strip along the line y = x. Which sides of the square is the strip parallel to?',
   steps:[['Notice','|x| + |y| ≤ 6 is a square with corners (6, 0), (0, 6), (−6, 0) and (0, −6); its sides have slopes 1 and −1. |x − y| ≤ 2 is the strip between the lines y = x − 2 and y = x + 2, parallel to two of the sides.'],
    ['Work it out','So the region is a rectangle. Along the strip it runs from the side x + y = −6 to the side x + y = 6, which are 12/√2 = 6√2 apart. Across, the strip is 4/√2 = 2√2 wide.'],
    ['Finish','The area is 6√2 × 2√2 = 24.'],
    ['Check','The whole square has area 12 × 12 ÷ 2 = 72 and sides 6√2. The strip covers 2√2 of its 6√2 width, a third of it: 72 ÷ 3 = 24 ✓.']],
   trap:'72 (E) is the whole square. 24√2 (B) takes the strip to be 12 long, the length of the square\'s diagonals, but the strip runs along a side, and the square is only 6√2 long that way.',
   takeaway:'Turn absolute values into lines. Then see the region as a familiar shape and measure it along its own directions.'},
  g15:{n:15,kind:'practice',unit:'coordinates',title:'How many points?',figure:'geo-twopts',
   text:'A = (0, 0) and B = (6, 8). How many points P in the plane have PA² + PB² = 50?',
   choices:['0','1','2','4','Infinitely many'],answer:'B',
   hint:'Write P = (x, y), expand both squares and complete the squares. What kind of set is it?',
   steps:[['Plan','Let P = (x, y). Then PA² + PB² = x² + y² + (x − 6)² + (y − 8)² = 2x² + 2y² − 12x − 16y + 100.'],
    ['Work it out','Setting this equal to 50 and dividing by 2 gives x² + y² − 6x − 8y + 25 = 0, which is (x − 3)² + (y − 4)² = 0.'],
    ['Finish','A sum of two squares is 0 only when both are 0, so the only point is (3, 4), the midpoint of AB: exactly 1 point.'],
    ['Check','For any P, PA² + PB² = 2PM² + AB²/2, with M the midpoint of AB. AB = 10, so the smallest possible value is 50, reached only at M ✓.']],
   trap:'Infinitely many (E) assumes the set is always a circle; here the circle has radius 0. 0 (A) misses that 50 is reached exactly at the midpoint.',
   takeaway:'A condition on squared distances is a circle around a centre. Complete the square before you count: the radius can be 0.'},
  g16:{n:16,kind:'example',unit:'right',title:'A kite with two right angles',figure:'geo-kite',
   text:'Quadrilateral ABCD has AB = AD = 6, CB = CD = 8, and right angles at B and D. What is the length of diagonal BD?',
   choices:['24/5','6','8','48/5','10'],answer:'D',
   steps:[['Notice','Triangle ABC has a right angle at B, so AC = √(6² + 8²) = 10. The figure is symmetric about AC, so BD is perpendicular to AC, and AC cuts it in half.'],
    ['Work it out','Half of BD is the height from B to the hypotenuse AC of triangle ABC. Its area is 6 × 8 ÷ 2 = 24, and also 10 × h ÷ 2, so h = 24/5.'],
    ['Finish','BD = 2 × 24/5 = 48/5.'],
    ['Check','Because of the right angles, B and D lie on the circle with diameter AC. So BD is a chord of that circle, shorter than the diameter AC = 10, and 48/5 = 9.6 is ✓.']],
   trap:'24/5 (A) is only half of BD. 10 (E) is the other diagonal, AC.',
   takeaway:'In a right triangle, the height to the hypotenuse is leg × leg ÷ hypotenuse.'},
  g17:{n:17,kind:'practice',unit:'right',title:'A rope with 60 knots',figure:'geo-rope',
   text:'A closed loop of rope has 60 knots spaced evenly around it, 1 m apart. Three people each hold a knot and pull the rope tight into a triangle with a right angle. How many different right triangles can they make, not counting copies that are only turned or flipped?',
   choices:['1','2','3','4','5'],answer:'B',
   hint:'The sides are whole numbers of metres that add up to 60. Substitute c = 60 − a − b into a² + b² = c² and simplify.',
   steps:[['Notice','The corners are at knots, so the sides are whole numbers a ≤ b < c with a + b + c = 60 and a² + b² = c².'],
    ['Work it out','Substituting c = 60 − a − b into a² + b² = c² and simplifying gives 2ab − 120a − 120b + 3600 = 0, that is (60 − a)(60 − b) = 1800.'],
    ['Solve','Both factors are less than 60, and their product is 1800, so the smaller factor is more than 30 and at most √1800 ≈ 42.4. The factor pairs are 36 × 50 and 40 × 45, which give a = 10, b = 24 and a = 15, b = 20.'],
    ['Finish','The triangles are 10-24-26 and 15-20-25: 2 triangles.'],
    ['Check','10 + 24 + 26 = 60 and 10² + 24² = 676 = 26² ✓; 15 + 20 + 25 = 60 and 15² + 20² = 625 = 25² ✓.']],
   trap:'1 (A) finds only 15-20-25, the 3-4-5 triangle scaled up, and misses 10-24-26, the 5-12-13 triangle doubled.',
   takeaway:'With a fixed perimeter p, a² + b² = c² becomes (p − a)(p − b) = p²/2, and a list of factor pairs finds every triangle.'},
  g18:{n:18,kind:'practice',unit:'right',title:'Two right triangles on one side',figure:'geo-semi',
   text:'Segment AB has length 10. Points C and D are on opposite sides of line AB, and angles ACB and ADB are right angles. AC = 6, and AD = BD. What is the length CD?',
   choices:['7','5√2','7√2','10','14'],answer:'C',
   hint:'Both right angles stand on AB, so C and D are on the circle with diameter AB. Where on that circle is D? Coordinates with the centre at the origin make the rest arithmetic.',
   steps:[['Notice','An angle in a semicircle is a right angle, so C and D lie on the circle with diameter AB: centre O, the midpoint of AB, radius 5. D is the point of that circle halfway between A and B, so OD is perpendicular to AB.'],
    ['Plan','Put O at the origin, A = (−5, 0), B = (5, 0) and D = (0, −5). C = (x, y), with y > 0, satisfies x² + y² = 25 and (x + 5)² + y² = 36.'],
    ['Work it out','Subtracting gives 10x + 25 = 11, so x = −7/5 and y = 24/5. Then CD² = (7/5)² + (24/5 + 5)² = 49/25 + 2401/25 = 98, and CD = 7√2.'],
    ['Check','BC = 8, and Ptolemy\'s theorem for ACBD, whose corners are on one circle, gives AC × BD + BC × AD = AB × CD: 6 × 5√2 + 8 × 5√2 = 10 × CD, so CD = 7√2 ✓.']],
   trap:'14 (E) adds AC and BC. 5√2 (B) is AD, and 10 (D) is the diameter.',
   takeaway:'Right angles on a common hypotenuse put both points on one circle. Then use the circle: coordinates, or Ptolemy\'s theorem.'},
  g19:{n:19,kind:'example',unit:'circles',title:'Two segments on a clock',figure:'geo-clock',
   text:'On a clock face, a straight segment joins 12 to 5, and another joins 1 to 9. What is the acute angle between the two segments where they cross?',
   choices:['75°','90°','105°','120°','150°'],answer:'A',
   steps:[['Notice','The twelve numbers sit on a circle, 30° of arc apart. An inscribed angle, with its corner on the circle, is half the arc it stands on.'],
    ['Plan','Call the crossing X and look at the triangle with corners 12, 9 and X. The angle at X between the directions to 12 and to 1 is an outside angle of that triangle, so it equals the sum of the triangle\'s angles at 12 and at 9.'],
    ['Work it out','The angle at 12, between the chords to 5 and to 9, stands on the arc from 5 to 9, 120°, so it is 60°. The angle at 9, between the chords to 12 and to 1, stands on the arc from 12 to 1, 30°, so it is 15°. The angle at X is 60° + 15° = 75°.'],
    ['Check','The other angle at X is 180° − 75° = 105°, which is half the sum of the other two arcs: (120° + 90°) ÷ 2 = 105° ✓. The acute angle is 75°.']],
   trap:'105° (C) is the obtuse angle. 150° (E) adds the two arcs, 30° and 120°, without halving.',
   takeaway:'Two chords that cross make an angle of half the sum of the arcs they cut off. An outside angle of a triangle of inscribed angles shows why.'},
  g20:{n:20,kind:'practice',unit:'circles',title:'Tangents from the common line',figure:'geo-twocircles',
   text:'Two circles cross at A and B. Point P is on line AB, outside both circles, with PB = 4 and PA = 9. PS is tangent to the first circle at S, and PT is tangent to the second circle at T. If angle SPT is a right angle, how long is ST?',
   choices:['6√2','9','10','12','13'],answer:'A',
   hint:'For a point outside a circle, the tangent length squared equals PA × PB for any line from P through the circle. Line PBA goes through both circles.',
   steps:[['Notice','Line PBA meets both circles at A and B. For each circle, the tangent from P has length² = PB × PA = 4 × 9 = 36.'],
    ['Work it out','So PS = PT = 6, and with the right angle at P, ST = √(6² + 6²) = 6√2.'],
    ['Check','The tangents are equal for any two circles through A and B, because PB × PA does not depend on the circle: every point of line AB outside the circles has equal tangents to both ✓.']],
   trap:'13 (E) adds PA and PB. 12 (D) adds the two tangent lengths. 9 (B) is PA.',
   takeaway:'The power of a point: PA × PB is the same for every line from P through a circle, and equals the tangent length squared.'},
  g21:{n:21,kind:'practice',unit:'circles',title:'Cut off by a tangent',figure:'geo-incircle',
   text:'Triangle ABC has AB = 13, BC = 14 and CA = 15. A line parallel to BC touches the triangle\'s inscribed circle and crosses AB at X and AC at Y. What is the perimeter of triangle AXY?',
   choices:['7','12','14','21','28'],answer:'C',
   hint:'The tangents from one point to a circle are equal. Follow the perimeter of AXY around: where does each tangent piece go?',
   steps:[['Notice','The inscribed circle touches AB at F and AC at E, and line XY touches it at G. Tangents from one point are equal: XF = XG and YE = YG.'],
    ['Work it out','So the perimeter AX + XY + YA = AX + XG + GY + YA = AX + XF + YE + YA = AF + AE.'],
    ['Finish','The tangent length from A is s − a, where s = (13 + 14 + 15) ÷ 2 = 21 and a = BC = 14. So AF = AE = 7, and the perimeter is 14.'],
    ['Check','The height from A to BC is 12, and the inscribed circle has radius 84 ÷ 21 = 4, so XY is 12 − 8 = 4 below A. Triangle AXY is ABC scaled by 4/12 = 1/3, with perimeter 42 ÷ 3 = 14 ✓.']],
   trap:'7 (A) is one tangent length from A instead of two. 21 (D) is half the perimeter of ABC. 28 (E) scales ABC by 2/3 instead of 1/3.',
   takeaway:'Equal tangents move lengths around a circle. A tangent line that cuts off a corner leaves a triangle whose perimeter is twice the tangent length from that corner.'},
  g22:{n:22,kind:'example',unit:'reflect',title:'Two bounces in a corridor',figure:'geo-corridor',
   text:'A corridor is 4 m wide, between two straight parallel walls. A ball starts at A, 1 m from the lower wall. It bounces off the upper wall, then off the lower wall, and stops at B, 3 m from the lower wall and 24 m further along the corridor. How far does the ball travel?',
   choices:['24','2√145','4√37','25','26'],answer:'E',
   steps:[['Notice','At each bounce the ball leaves the wall at the angle it arrived. Reflect the corridor in the wall it hits, and the path goes straight on into the reflected copy.'],
    ['Plan','Unfold twice. Reflecting in the upper wall puts the lower wall at height 8, and the copy of B beyond it at 8 + 3 = 11. Measured from the lower wall, A is at (0, 1) and the final copy of B is at (24, 11).'],
    ['Work it out','The unfolded path is one straight segment, of length √(24² + 10²) = √676 = 26.'],
    ['Check','The segment from (0, 1) to (24, 11) crosses height 4 at 7.2 m and height 8 at 16.8 m, both between A and B: one bounce on each wall, in the right order ✓.']],
   trap:'2√145 (B) is the straight line from A to B, with no bounces. 4√37 (C) bounces off the upper wall only.',
   takeaway:'Unfold a bouncing path: reflect once for each bounce, then measure one straight line.'},
  g23:{n:23,kind:'practice',unit:'reflect',title:'A corner of two mirrors',figure:'geo-corner',
   text:'Two mirrors stand along the positive x-axis and the positive y-axis, meeting at a right angle at the origin and facing the region x > 0, y > 0. A laser at (6, 4) is aimed at the point (3, 0). The beam reflects off the first mirror, then off the second, and leaves. How far apart are the line of the incoming beam and the line of the outgoing beam?',
   choices:['12/5','24/5','5','6','2√13'],answer:'B',
   hint:'A reflection in the x-axis followed by one in the y-axis is a half turn about the origin. What does a half turn do to a line, and how far is the incoming line from the origin?',
   steps:[['Notice','Reflecting in the x-axis and then in the y-axis sends (x, y) to (−x, −y): a half turn about the origin. So the outgoing beam lies on the half turn of the incoming line, which is parallel to it.'],
    ['Work it out','The incoming line through (6, 4) and (3, 0) is 4x − 3y = 12. Its distance from the origin is 12 ÷ √(4² + 3²) = 12/5. Its half turn is the line 4x − 3y = −12, on the other side of the origin and also 12/5 from it.'],
    ['Finish','The two parallel lines are 12/5 + 12/5 = 24/5 apart.'],
    ['Check','Trace the beam: from (3, 0) it heads up and to the left, reaches the y-axis at (0, 4), and leaves along the direction (3, 4), on the line 4x − 3y = −12 ✓.']],
   trap:'12/5 (A) is each line\'s distance from the corner, not the distance between the lines. 5 (C) is the distance from the laser to the first mirror. 2√13 (E) is the laser\'s distance from the corner.',
   takeaway:'Two reflections in perpendicular lines make a half turn. A corner of two mirrors sends a beam back parallel to itself.'},
  g24:{n:24,kind:'practice',unit:'reflect',title:'Ten bounces to the far corner',figure:'geo-table',
   text:'A billiard table is a 2 m by 1 m rectangle with a pocket at each corner and nowhere else. A ball is hit from corner A. It rolls in straight lines, bounces off the sides as light does off a mirror, and drops into the first pocket it reaches. It bounces exactly 10 times and then drops into corner C, opposite A. In how many different directions could it have started?',
   choices:['2','3','4','6','11'],answer:'C',
   hint:'Instead of bouncing the ball, reflect the table in each side it hits. The path becomes a straight line through a grid of copies of the table. Which copies of C can the line reach after 10 crossings, and what must it miss on the way?',
   steps:[['Notice','Reflect the table in each side the ball hits, instead of bouncing the ball. The ball then goes straight through a grid of copies of the table. With A at (0, 0), the corners of the copies are the points (2a, b) for whole numbers a and b, and the copies of C are those with a and b both odd.'],
    ['Work it out','A straight shot to the corner (2i, j) crosses i − 1 vertical and j − 1 horizontal grid lines, one bounce each. So (i − 1) + (j − 1) = 10 and i + j = 12, with i and j odd: (1, 11), (3, 9), (5, 7), (7, 5), (9, 3) and (11, 1).'],
    ['Finish','The shot for (3, 9), towards the point (6, 9), passes the corner (2, 3) first. That is a copy of C, so the ball drops in after only 2 bounces; the same goes for (9, 3). A shot meets no earlier corner exactly when i and j have no common factor, which leaves 4 directions.'],
    ['Check','The four are (1, 11), (5, 7), (7, 5) and (11, 1): i runs over the numbers below 12 with no factor in common with 12. The size of the table does not change the count.']],
   trap:'6 (D) counts every pair of odd numbers that add up to 12, but the shots for (3, 9) and (9, 3) reach a pocket after only 2 bounces. 11 (E) counts every way to share the 10 bounces between the two directions, including shots that end in another pocket.',
   takeaway:'Unfold a bouncing path into a straight line through copies of the table. Bounces become grid lines crossed, and pockets become grid points.'}},
 sets:[
  {id:'tier-a',title:'Tier A warm-up',problems:['g02','g03','g05','g06','g08','g09'],minutes:15,lead:'The six Tier A practice problems in 15 minutes: 2½ minutes each, a little faster than contest pace, because early problems should take less time.'},
  {id:'pace',title:'Contest pace',problems:['g02','g03','g05','g06','g08','g09','g11','g12','g14','g15','g17','g18'],minutes:36,lead:'All twelve Tier A and B practice problems in 36 minutes: 3 minutes each, the pace of a 25-problem contest in 75 minutes.'},
  {id:'tier-c',title:'Tier C',problems:['g20','g21','g23','g24'],minutes:16,lead:'The four Tier C practice problems in 16 minutes. Hard problems take longer; decide early which ones to leave.'}],
 history:{}
};

const api={BANK:GEOMETRY,FIGURES};
root.QuidenceContestGeometry=api;if(typeof module==='object'&&module.exports)module.exports=api;
})(typeof window==='undefined'?globalThis:window);

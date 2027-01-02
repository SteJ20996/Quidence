'use strict';
// Every problem of the algebra bank recomputed from its own statement, in a way that does not follow the written
// solution: by trying every case, by running the story minute by minute, or by exact elimination over all the facts.
// Where a statement leaves numbers open, several of them are tried, and the answer must be the same each time. A solver
// returns the choice as it is printed.
const range=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i);
const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a;};
function F(n,d=1){if(typeof n==='object')return n;n=BigInt(n);d=BigInt(d);if(d<0n){n=-n;d=-d;}const g=gcd(n,d)||1n;return{n:n/g,d:d/g};}
const add=(a,b)=>F(a.n*b.d+b.n*a.d,a.d*b.d),sub=(a,b)=>F(a.n*b.d-b.n*a.d,a.d*b.d),mul=(a,b)=>F(a.n*b.n,a.d*b.d),div=(a,b)=>F(a.n*b.d,a.d*b.n);
const cmp=(a,b)=>{const x=a.n*b.d-b.n*a.d;return x<0n?-1:x>0n?1:0;};
// A number as the bank prints it: whole, negative with a true minus sign, or with a half.
function show(a){a=F(a);const s=a.n<0n?'−':'',n=a.n<0n?-a.n:a.n;if(a.d===1n)return s+n;if(a.d===2n)return s+n/2n+'½';throw Error('no printed form for '+a.n+'/'+a.d);}
function one(values,what){const all=new Set(values.map(v=>typeof v==='object'?v.n+'/'+v.d:String(v)));if(all.size!==1)throw Error(what+' has '+all.size+' answers: '+[...all].slice(0,5).join(', '));return values[0];}
// Linear facts [coefficients…, constant]: the value of a combination of the unknowns if the facts fix it, or an error if
// they leave it open. The unknowns themselves may stay open.
function fixed(facts,wanted){
 const m=facts.map(r=>r.map(x=>F(x))),n=wanted.length;let row=0;const pivots=[];
 for(let c=0;c<n&&row<m.length;c++){const r=m.findIndex((x,i)=>i>=row&&x[c].n!==0n);if(r<0)continue;[m[row],m[r]]=[m[r],m[row]];const k=m[row][c];m[row]=m[row].map(x=>div(x,k));
  for(let i=0;i<m.length;i++)if(i!==row&&m[i][c].n!==0n){const q=m[i][c];m[i]=m[i].map((x,j)=>sub(x,mul(q,m[row][j])));}pivots.push(c);row++;}
 for(const r of m.slice(row))if(r[n].n!==0n)throw Error('the facts contradict each other');
 let w=wanted.map(x=>F(x)),v=F(0);pivots.forEach((c,i)=>{const k=w[c];v=add(v,mul(k,m[i][n]));w=w.map((x,j)=>sub(x,mul(k,m[i][j])));});
 if(w.some(x=>x.n!==0n))throw Error('the facts leave it open');return v;
}
const digitSum=n=>String(n).split('').reduce((s,d)=>s+Number(d),0);

const SOLVE={
 a01(){return show(fixed([[4,7,34],[7,4,43]],[10,1]));},
 a02(){return show(fixed([[12,18,8],[18,12,7]],[60,60]));},
 a03(){// Every box with edges in half centimeters up to 20 cm, and the edges left open: ab + bc + ca, a + b + c as unknowns.
  const out=[];for(let a=1;a<=40;a++)for(let b=a;b<=40;b++)for(let c=b;c<=40;c++){const v=a*b*c;if((a+2)*(b+2)*(c+2)-v===120*8&&v-(a-2)*(b-2)*(c-2)===84*8)out.push(2*(a*b+b*c+c*a)/4);}
  if(!out.length)throw Error('a03 has no box');const byFacts=show(fixed([[1,1,119],[1,-1,83]],[2,0]));if(one(out.map(String),'a03')!==byFacts)throw Error('a03');return byFacts;},
 a04(){return show(one([[10,100],[7,90],[33,250],[12,61]].map(([pages,long])=>{const hours=div(F(40*long),F(pages));return div(mul(hours,mul(F(pages),F(3,2))),mul(F(long),F(6,5)));}),'a04'));},
 a05(){return show(mul(F(100),one([[100,1],[360,7],[52,3]].map(([people,land])=>{const a=mul(F(people),F(5,4)),crowd=div(add(a,F(people)),F(3*land));return div(sub(a,mul(crowd,F(land))),a);}),'a05')))+'%';},
 a06(){return show(mul(F(100),one([[100,100],[250,80],[40,7]].map(([weight,cost])=>{const almond=div(mul(F(cost),F(3,4)),mul(F(weight),F(1,4))),oats=div(mul(F(cost),F(1,4)),mul(F(weight),F(3,4)));return div(almond,add(almond,oats));}),'a06')))+'%';},
 a07(){// The stack is 180 parts; the copiers do 5 and 4 of them in a minute. Every pair of starting minutes for the breaks.
  const out=[];for(const s of range(0,16))for(const t of range(0,16)){let done=0,m=0;while(done<180){if(m<s||m>=s+4)done+=5;if(m<t||m>=t+4)done+=4;m++;}if(done!==180)throw Error('a07 ends inside a minute');out.push(m);}return show(one(out,'a07'));},
 a08(){// The tank is 24 parts: the tap brings 4 an hour, and above 12 parts the hole takes 3 an hour. Quarters of an hour.
  let level=0,q=0;while(level<96){level+=4-(level>=48?3:0);q++;}if(level!==96)throw Error('a08');return show(F(q,4));},
 a09(){// The battery is 600 parts: the charger brings 5 a minute, a video takes 2 a minute.
  let level=0,m=0;while(level<600){level+=5-(m<60?2:0);m++;}if(level!==600)throw Error('a09');return`${Math.floor(m/60)} hours ${m%60} minutes`;},
 a10(){return show(one(range(1,76).flatMap(x=>range(1,76).filter(y=>x*y+x+y===76).map(y=>x+y)),'a10'));},
 a11(){return show(range(0,20).reduce((n,x)=>n+range(0,20).filter(y=>x*y+12===3*x+4*y).length,0));},
 a12(){let best=0;for(let m=2;m<=1500;m++)for(let n=1;n<=1500;n++){if(3*(n+(m-1))===m*n)best=Math.max(best,m*n);}return show(best);},
 a13(){for(let n=1;;n++)if(cmp(sub(F(n,n+1),F(n-1,n)),F(1,100))<0)return'Day '+n;},
 a14(){let p=F(1);for(let n=2;;n++){p=mul(p,F(n*n,(n-1)*(n+1)));if(cmp(p,F(19,10))>0)return show(n);}},
 a15(){return show(range(1,998).reduce((s,n)=>s+digitSum(n+1)-digitSum(n),0));},
 a16(){// Every price in cents for which someone takes the trip.
  const money=c=>c*(8000-2*c);return'$'+show(F(one(range(1,3999).filter(c=>c!==1400&&money(c)===money(1400)),'a16'),100));},
 a17(){const slope=(81-16)/(9+4),other=one(range(-200,200).filter(x=>x!==-2&&(x*x-4)/(x+2)===slope),'a17');return show(one([4-slope*-2,other*other-slope*other],'a17'));},
 a18(){const r=Math.sqrt(100-28),p=(10+r)/2,q=(10-r)/2;if(Math.abs(p*q-7)>1e-12)throw Error('a18');const d=Math.hypot(p-q,q-p);return c=>{const m=c.match(/^(\d+)(?:√(\d+))?$/);return Math.abs(Number(m[1])*Math.sqrt(Number(m[2]||1))-d)<1e-9;};},
 a19(){// b from the two equal values, c from the third fact, then the lowest value on a fine grid.
  const b=fixed([[3-11,121-9]],[1]),c=fixed([[1,20-25-5*Number(b.n)]],[1]),f=x=>x*x+Number(b.n)*x+Number(c.n);if(b.d!==1n||c.d!==1n)throw Error('a19');return show(Math.min(...range(-4000,4000).map(i=>f(i/100))));},
 a20(){let n=0;for(let x=-60;x<=60;x++)for(let y=-60;y<=60;y++)if(x*x+y*y<4*x+6*y)n++;return show(n);},
 a21(){const low=s=>Math.min(...range(-1000,1000).map(i=>{const x=i/100;return x**4+s*8*x*x+25;}));return show(low(-1)+low(1));},
 a22(){const x=one(range(-100,100).filter(t=>3*t-8===t),'a22');if(x!==4)throw Error('a22');return show(one(range(-500,500).filter(v=>v===2*v+5),'a22'));},
 a23(){// The nine results for the numbers 3, 7 and 8 as unknowns, with the rule for every choice of a, b and c.
  const at=[3,7,8],i=(a,b)=>at.indexOf(a)*3+at.indexOf(b),row=(terms,value)=>{const r=Array(10).fill(0);for(const[k,c]of terms)r[k]+=c;r[9]=value;return r;},facts=[row([[i(7,3),1]],10),row([[i(3,8),1]],-4)];
  for(const a of at)for(const b of at)for(const c of at)facts.push(row([[i(a,b),1],[i(b,c),1],[i(a,c),-1]],0));
  const want=Array(9).fill(0);want[i(8,7)]=1;return show(fixed(facts,want));},
 a24(){const f=new Map([[2,9]]);for(let go=true;go;){go=false;for(const[x,v]of[...f]){const k=12-v;if(!f.has(k)){f.set(k,x);go=true;}else if(f.get(k)!==x)throw Error('a24 contradicts itself');}}return show(f.get(9));},
 a25(){const out=[];for(let n=2;n<=60;n++)for(let s=n;s<=100*n;s++)if(s*(n+1)===(s-24+14+31)*n)out.push(F(s,n));return show(one(out,'a25'));},
 a26(){// Screens of several sizes, in lengths that both kinds of pixel fill exactly.
  const v=one([[400,400,4],[800,600,4],[2000,1200,20]].map(([w,h,p])=>{const W=w*6/5,H=h*6/5,P=p*3/4;if([w/p,h/p,W/P,H/P].some(x=>!Number.isInteger(x)))throw Error('a26');return F((W/P)*(H/P),(w/p)*(h/p));}),'a26');return String(Number(v.n)/Number(v.d));},
 a27(){let best=null;for(let q=1;q<=600;q++){const d=F(q,4);if(cmp(add(div(d,F(40)),div(d,F(120))),F(1))<=0)best=d;}return show(best);},
 a28(){return show(range(1,20).reduce((n,x)=>n+range(1,20).filter(y=>x*x+5*y===y*y+5*x).length,0));},
 a29(){let p=F(40);for(let w=1;w<=19;w++){const part=mul(p,F(1,w+1));p=w%2?add(p,part):sub(p,part);}return'$'+show(p);},
 a30(){const cost=v=>add(F(v),F(3600,v));return show(one(range(1,3600).filter(v=>v!==45&&cmp(cost(v),cost(45))===0),'a30'));},
 a31(){// k is a value if x² − 6x + 14 = 60/k has a real solution: 36 − 4(14 − 60/k) is not negative. 0 never is.
  return show(range(1,200).filter(k=>cmp(F(36),mul(F(4),sub(F(14),F(60,k))))>=0).length);},
 a32(){const y=one(range(-60,60).filter(t=>cmp(add(F(2),F(3*t,12)),F(7))===0),'a32');return show(add(F(11),F(12*y,12)));}
};
module.exports={SOLVE,fixed,show,F};

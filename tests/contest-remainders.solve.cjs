'use strict';
// Every problem of the remainder bank recomputed from its own statement with exact whole numbers, in a way that does
// not follow the written solution: the large numbers are written out in full wherever a computer can hold them. Only
// the towers need remainders of remainders; there the exponent is reduced by a cycle that is found by trying, not by a
// theorem. A solver returns the choice as it is printed, or for a "which of these" problem a test a choice must pass.
const range=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i),B=BigInt,mod=(a,m)=>((a%m)+m)%m;
// The remainder of base^e for every e: the list is written until a remainder comes back, which gives where the cycle
// starts and how long it is.
function cycle(base,m){const list=[],at=new Map();let x=1%m;while(!at.has(x)){at.set(x,list.length);list.push(x);x=x*base%m;}const start=at.get(x);return{list,start,length:list.length-start};}
// The remainder of a tower, read from the top: tower([7,8,9],10) is the remainder of 7^(8^9) by 10. A small exponent is
// used as it is; a large one is swapped for one at least as large as the start of the cycle with the same remainder.
function value(t){let v=B(t.at(-1));for(const b of t.slice(0,-1).reverse()){if(v>60n)return null;v=B(b)**v;}return v;}
function tower(t,m){if(t.length===1)return t[0]%m;const{list,start,length}=cycle(t[0]%m,m),exact=value(t.slice(1));
 if(exact!==null&&exact<B(list.length))return list[Number(exact)];
 const e=exact!==null?Number(exact%B(length)):tower(t.slice(1),length);let k=e;while(k<start)k+=length;return list[k];}
// The whole part of r × 10^places for r = (a + b√d)^n, with whole-number square roots.
function root(n){if(n<2n)return n;let x=1n<<B(Math.ceil(n.toString(2).length/2));for(;;){const y=(x+n/x)>>1n;if(y>=x)return x;x=y;}}
function surd(a,b,d,n){let u=1n,v=0n;for(let i=0;i<n;i++)[u,v]=[u*B(a)+v*B(b)*B(d),u*B(b)+v*B(a)];return{u,v,d:B(d)};}
const scaled=({u,v,d},places)=>{const k=10n**B(places);return u*k+root(v*v*d*k*k);};
function* draws(list,k,start=0,pick=[]){if(pick.length===k){yield pick;return;}for(let i=start;i<list.length;i++)yield*draws(list,k,i+1,[...pick,list[i]]);}
function* orders(list,pick=[]){if(!list.length){yield pick;return;}for(let i=0;i<list.length;i++)yield*orders([...list.slice(0,i),...list.slice(i+1)],[...pick,list[i]]);}
const gcd=(a,b)=>b?gcd(b,a%b):a,ratio=(n,d)=>{const g=gcd(n,d);return n/g+'/'+d/g;};

const SOLVE={
 r01(){let x=3n,c=0;for(let i=0;i<50;i++){x*=7n;if(String(x).endsWith('9'))c++;}return c;},
 r02(){// Every exponent that fits the statement, not only the smallest.
  const out=new Set(range(1,90).filter(n=>2n**B(n)%13n===5n).map(n=>2n**B(n+30)%13n));if(out.size!==1)throw Error('r02 depends on n');return[...out][0];},
 r03(){return range(1,100).filter(n=>2n**B(n)%7n===3n**B(n)%5n).length;},
 r04(){let minute=1n;for(let i=0;i<30;i++)minute*=2n;return minute%60n;},
 r05(){const seen=new Set(range(1,300).map(n=>String(3n**B(n)%70n)));return c=>seen.has(c);},
 r06(){const times={};for(const n of range(1,400)){const r=2n**B(n)%144n;times[r]=(times[r]||0)+1;}return Object.values(times).filter(k=>k===1).length;},
 r07(){return String(99n+98n**2n+97n**3n).slice(-2);},
 r08(){// Several numbers m and n that fit the statement, not only 4 and 11.
  const out=new Set();for(const a of[0,1,7])for(const b of[0,2,5])out.add(B(4+15*a)**21n*B(11+15*b)**20n%15n);if(out.size!==1)throw Error('r08 depends on m and n');return[...out][0];},
 r09(){return range(1,100).filter(n=>n**3%7===1).length;},
 r10(){return range(1,50).reduce((s,n)=>s+B(n*n)*2n**B(n),0n)%16n;},
 r11(){return range(1,50).reduce((s,k)=>s+B(2*k-1)**B(2*k),0n)%8n;},
 r12(){let s=0n,f=1n;const left=[];for(let n=1;n<=200;n++){f*=B(n);s+=f;left.push(s%125n);}let n=200;while(left[n-2]===left[199])n--;return n;},
 r13(){const pairs=[];for(const[a,b]of draws(range(2,15),2))if(a*b%17===1)pairs.push([a,b]);if(pairs.length!==7||new Set(pairs.flat()).size!==14)throw Error('r13 has no single way to pair');return Math.max(...pairs.map(([a,b])=>a*b));},
 r14(){const cubes=range(1,13).map(n=>n**3),all=cubes.reduce((a,b)=>a+b),lost=range(1,13).filter(n=>(all-n**3)%11===0);if(lost.length!==1)throw Error('r14 has '+lost.length+' answers');return lost[0]+'³';},
 r15(){let hit=0,all=0;for(const d of draws(range(1,12).map(n=>2**n),3)){all++;if((d[0]+d[1]+d[2])%7===0)hit++;}return ratio(hit,all);},
 r16(){for(let k=1;;k++)if(B('24'.repeat(k))%99n===0n)return k;},
 r17(){const fit=range(10,99).filter(x=>{for(const o of orders(['12','23','34','45','56',String(x)]))if(B(o.join(''))%99n!==0n)return false;return true;});if(fit.length!==1)throw Error('r17 has '+fit.length+' answers');return fit[0];},
 r18(){const fit=range(0,999).filter(m=>{const v=365*1e6+m*1000+241;return v%7===0&&v%11===0&&v%13===0;});if(fit.length!==1)throw Error('r18 has '+fit.length+' answers');return String(fit[0]).padStart(3,'0');},
 r19(){return String(range(1,12).reduce((s,n)=>s+2n**B(n*n),0n)).at(-1);},
 r20(){return range(1,30).filter(n=>{let e=3**n;return e<=3**9?2n**B(e)%13n===5n:tower([2,3,n],13)===5;}).length;},
 r21(){return range(1,50).filter(n=>(n<=12?3n**(2n**B(n))%10n===9n**B(n)%10n:B(tower([3,2,n],10))===9n**B(n)%10n)).length;},
 r22(){// x = 3 + 2√2 = 3 + √8 is the root of x + 1/x = 6 above 1.
  return range(1,50).filter(n=>String(scaled(surd(3,1,8,n),0)).at(-1)==='3').length;},
 r23(){// The distance to the nearest whole number, to 12 places.
  const k=10n**12n;for(let n=1;;n++){const part=scaled(surd(2,1,5,n),12)%k,gap=part<k/2n?part:k-part;if(gap*1000n<k)return n;}},
 r24(){const{u,v}=surd(4,1,3,40);return String(u*u-3n*v*v).at(-1);}
};
module.exports={SOLVE,tower,cycle,value,surd,scaled};

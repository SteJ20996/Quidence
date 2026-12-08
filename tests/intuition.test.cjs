'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),D=require('../intuition/data.js'),{calc}=require('../intuition/math.js'),R=require('../intuition/records.js'),Answer=require('../intuition/answer.js'),P=require('../assets/sync-policy.js');
const d=id=>D.find(x=>x.id===id);
const store=()=>{const values=new Map();return {values,getItem:k=>values.get(k)??null,setItem:(k,v)=>values.set(k,v),removeItem:k=>values.delete(k),keys:()=>[...values.keys()]};};
function attempt(){return {id:'a',locale:'en',createdAt:'2026-10-24',value:3,draftPrediction:0,draftReason:'A larger circumference.',confidence:1,original:{choice:0,choiceText:'The middle band',question:d('sphere').claim.en,reason:'A larger circumference.',confidence:1,locale:'en'},observations:'Both areas match.',settings:[],transfer:'20',checks:[],reflection:'The ds factor matters.',final:2,completedAt:null,step:3};}
test('all twenty questions across nineteen subjects have complete English text and finite slider states',()=>{assert.equal(D.length,20);assert.equal(new Set(D.map(x=>x.id)).size,20);assert.equal(new Set(D.map(x=>x.subject)).size,19);for(const row of D){{for(const k of ['title','claim','options','control','explain','transfer','transferWhy']){assert.ok(row[k].en?.length,`${row.id} ${k}`);assert.deepEqual(Object.keys(row[k]),['en'],`${row.id} ${k} has English only`);}assert.equal(row.options.en.length,4);if(typeof row.formula==='object')assert.deepEqual(Object.keys(row.formula),['en']);}assert.ok(row.answer>=0&&row.answer<4);for(let v=row.range[0];v<=row.range[1]+1e-9;v+=row.range[2])assert.ok(calc(row,+v.toFixed(6)).every(Number.isFinite),`${row.id}: ${v}`);}});
test('models agree with independently calculated counterexamples, boundaries and transfer values',()=>{assert.equal(calc(d('multiply'),.5)[2],4);assert.deepEqual(calc(d('plans'),6),[24,24,0]);assert.equal(calc(d('perimeter'),6)[2],36);assert.equal(calc(d('perimeter'),5)[2],35);assert.equal(calc(d('square'),.5)[2],-.25);assert.equal(calc(d('square'),-.5)[2],.75);assert.equal(calc(d('waves'),.5)[1],4);assert.deepEqual(calc(d('groups'),10),[36,74,10]);assert.deepEqual(calc(d('groups'),50),[60,50,50]);assert.deepEqual(calc(d('transforms'),2),[-1,2,-2,1]);assert.deepEqual(calc(d('transforms'),1),[-1,1,-1,1]);assert.deepEqual(calc(d('primes'),40),[40,1681,41]);for(let n=0;n<40;n++)assert.equal(calc(d('primes'),n)[2],0);assert.deepEqual(calc(d('choices'),3),[1,1]);assert.deepEqual(calc(d('apex'),1),[5,0,-10]);assert.equal(calc(d('apex'),1.2)[1],-2);assert.deepEqual(calc(d('circuit'),3),[4,3,1]);});
test('HH and HT: the chances by flip n match every sequence of flips, and the averages are 6 and 4',()=>{
 const m=d('patterns');assert.equal(m.answer,1);assert.equal(m.group,'further');assert.equal(m.course,'courses/quantitative/');
 for(let n=1;n<=14;n++){let hh=0,ht=0;for(let code=0;code<2**n;code++){let s='';for(let i=0;i<n;i++)s+=(code>>i)&1?'H':'T';if(s.includes('HH'))hh++;if(s.includes('HT'))ht++;}
  const r=calc(m,n);assert.equal(r[0],n);assert(Math.abs(r[1]-hh/2**n)<1e-12,'HH by '+n);assert(Math.abs(r[2]-ht/2**n)<1e-12,'HT by '+n);assert(r[2]>=r[1]);}
 assert.equal(calc(m,4)[1],8/16);assert.equal(calc(m,4)[2],11/16);
 // The average wait is the sum over n of the chance it has not yet appeared.
 let eHH=0,eHT=0;for(let n=0;n<200;n++){eHH+=n?1-calc(m,n)[1]:1;eHT+=n?1-calc(m,n)[2]:1;}assert(Math.abs(eHH-6)<1e-9);assert(Math.abs(eHT-4)<1e-9);
 // The transfer: THT waits 2 + 8 = 10 flips, checked by solving the waiting equations on the states '', T and TH.
 const E=[0,0,0];for(let it=0;it<5000;it++){E[2]=1+0.5*0+0.5*E[0];E[1]=1+0.5*E[2]+0.5*E[1];E[0]=1+0.5*E[1]+0.5*E[0];}assert(Math.abs(E[0]-m.target)<1e-9);assert.equal(m.target,10);
});
test('the heating model follows the stated specific and latent heats, stays flat while melting and boiling, and gives the transfer value',()=>{
 const m=d('melt');assert.equal(m.answer,1);assert.equal(m.group,'science');
 // Independent stage boundaries from the stated values: 100 g, −10 °C, 150 J each second.
 const warm=100*2.09*10,melt=100*334,heat=100*4.18*100,boil=2260,at=e=>e/150;
 assert(Math.abs(calc(m,0)[1]+10)<1e-9);assert.equal(calc(m,0)[2],100);
 for(let t=Math.ceil(at(warm));t<=Math.floor(at(warm+melt));t++){assert.equal(calc(m,t)[1],0);const ice=100-(150*t-warm)/334;assert(Math.abs(calc(m,t)[2]-ice)<1e-9);}
 for(let t=Math.ceil(at(warm+melt+heat));t<=600;t++)assert.equal(calc(m,t)[1],100);
 assert(Math.abs(calc(m,600)[4]-(150*600-warm-melt-heat)/boil)<1e-9);
 // Between the plateaus the water warms at 150 ÷ (100 × 4.18) °C each second, half the rate of the ice.
 assert(Math.abs((calc(m,400)[1]-calc(m,300)[1])/100-150/418)<1e-9);assert(Math.abs((calc(m,10)[1]-calc(m,0)[1])/10-150/209)<1e-9);
 for(let t=0;t<600;t+=10)assert(calc(m,t+10)[1]>=calc(m,t)[1]);
 assert.equal(m.target,50*334/100);assert(Math.round(at(melt))===223&&Math.round(at(warm))===14);
});
test('the card model turns over exactly the cards whose hidden side could break the rule, checked against every letter and digit',()=>{
 const c=d('cards');assert.equal(c.answer,1);assert.equal(c.target,3);
 const letters=[...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'],digits=[...'0123456789'],breaks=(letter,digit)=>'AEIOU'.includes(letter)&&Number(digit)%2===1;
 // A visible letter hides a digit and a visible digit hides a letter; a card must be turned if some hidden side breaks the rule.
 const must=face=>letters.includes(face)?digits.some(x=>breaks(face,x)):letters.some(x=>breaks(x,face));
 ['E','K','4','7'].forEach((face,i)=>assert.equal(calc(c,i+1)[2],must(face)?1:0,face));
 assert.deepEqual(['E','K','4','7'].filter(must),['E','7']);assert.equal(c.options.en[c.answer],'E and 7');
 assert.equal(['A','B','2','5','8','9'].filter(must).length,c.target);assert(!['A','B','2','5','8','9'].includes(String(c.target)),'the count is not also a card face');
});
test('every point the fair-meeting model visits is equally far from both friends, and the transfer point is (4, 0)',()=>{
 const f=d('fair');assert.equal(f.answer,1);for(let v=f.range[0];v<=f.range[1]+1e-9;v+=f.range[2]){const [x,y,pa,pb]=calc(f,+v.toFixed(6));assert.ok(Math.abs(3*x+2*y-6)<1e-12,'on 3x + 2y = 6');assert.ok(Math.abs(pa-pb)<1e-12,'PA = PB at x = '+x);}
 // Off the line, P is closer to one friend: (0, 0) gives PA² = 10 and PB² = 34.
 assert.equal((0+3)**2+(0-1)**2,10);assert.equal((0-3)**2+(0-5)**2,34);
 // Transfer: (4 − 1)² + (y − 1)² = (4 − 5)² + (y − 3)² simplifies to 4y = 0.
 const y=[...Array(41)].map((_,i)=>(i-20)/4).find(y=>(4-1)**2+(y-1)**2===(4-5)**2+(y-3)**2);assert.equal(y,f.target);
});
test('independent surface integration confirms equal-width sphere bands, including caps',()=>{for(const a of [-5,-4,-2,0,3,4]){let area=0,N=5000,dx=1/N;for(let j=0;j<N;j++){let x=a+(j+.5)*dx,y=Math.sqrt(25-x*x),yp=-x/y;area+=2*Math.PI*y*Math.sqrt(1+yp*yp)*dx;}assert.ok(Math.abs(area-10*Math.PI)<1e-8);}});
test('numeric checks accept decimal commas and Unicode minus, and reject ambiguous or nonfinite input',()=>{for(const [raw,value]of [['0,75',.75],['.75',.75],['−2',-2],[' 20 ',20],['1e1',10]])assert.equal(Answer.parse(raw),value);for(const raw of ['', 'NaN','Infinity','1,234.5','0x10','two','1e999'])assert.equal(Answer.parse(raw),null);});
test('original answers and earlier attempts survive saves, reloads and native record backup/restore',()=>{const storage=store(),r=R.create(storage);r.data.activities.sphere={attempts:[attempt()]};const original=JSON.stringify(r.data.activities.sphere.attempts[0].original);assert(r.save());r.data.activities.sphere.attempts.push({...attempt(),id:'b',original:null});assert(r.save());const loaded=R.create(storage);assert.equal(JSON.stringify(loaded.data.activities.sphere.attempts[0].original),original);assert.equal(loaded.data.activities.sphere.attempts.length,2);assert(P.valid(R.KEY,storage.getItem(R.KEY)));const native=require('../assets/local-records.js').create(storage,P),backup=native.exportWork();assert.equal(backup.records[R.KEY],storage.getItem(R.KEY));const target=store();require('../assets/local-records.js').create(target,P).restore(backup);assert.equal(target.getItem(R.KEY),storage.getItem(R.KEY));});
test('unreadable records, denied storage and simultaneous tabs cannot overwrite original evidence',()=>{for(const raw of ['{broken','{"schema":"unknown","activities":{}}',JSON.stringify({...R.fresh(),activities:{sphere:{attempts:[]}}})]){const s=store();s.setItem(R.KEY,raw);const r=R.create(s);r.data.activities.sphere={attempts:[attempt()]};assert.equal(r.save(),false);assert.equal(s.getItem(R.KEY),raw);assert.equal(r.exportData().unreadableOriginalRecord,raw);}const denied=R.create({getItem(){throw Error('denied');},setItem(){throw Error('denied');}});assert.equal(denied.save(),false);const s=store(),a=R.create(s),b=R.create(s);a.data.activities.sphere={attempts:[attempt()]};assert(a.save());const original=s.getItem(R.KEY);b.data.activities.groups={attempts:[attempt()]};assert.equal(b.save(),false);assert.equal(s.getItem(R.KEY),original);});
test('site-wide record clearing recognizes Intuition Lab records',()=>{const s=store();s.setItem(R.KEY,JSON.stringify(R.fresh()));const api=require('../assets/local-records.js').create(s,P);assert.equal(api.usage().groups,1);api.clear();assert.equal(s.getItem(R.KEY),null);});

test("impossible stored slider settings cannot crash a restored activity",()=>{for(const value of [4,1.5,NaN]){const x={...attempt(),value};const raw=JSON.stringify({...R.fresh(),activities:{choices:{attempts:[x]}}});const s=store();s.setItem(R.KEY,raw);const r=R.create(s);assert.equal(r.save(),false);assert.equal(s.getItem(R.KEY),raw);}});

test('the circle model counts regions correctly: the drawn points give distinct crossings, and Euler’s formula agrees with every readout',()=>{
 const r=d('regions');assert.equal(r.answer,1);assert.equal(r.target,57);
 // The lab draws the points at these angles; the test reads them from the source so the two cannot drift apart.
 const src=require('node:fs').readFileSync(require('node:path').join(__dirname,'../intuition/lab.js'),'utf8'),angles=JSON.parse(src.match(/case'regions':\{[^\n]*\n?const A=(\[[^\]]+\])/)[1]);
 assert.equal(angles.length,8);
 for(let n=r.range[0];n<=r.range[1];n++){
  const P=angles.slice(0,n).map(a=>[Math.cos(a*Math.PI/180),Math.sin(a*Math.PI/180)]),chords=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)chords.push([P[i],P[j]]);
  const cuts=chords.map(()=>0),points=[];
  for(let a=0;a<chords.length;a++)for(let b=a+1;b<chords.length;b++){const[[px,py],[qx,qy]]=chords[a],[[rx,ry],[sx,sy]]=chords[b],den=(qx-px)*(sy-ry)-(qy-py)*(sx-rx);if(Math.abs(den)<1e-12)continue;const t=((rx-px)*(sy-ry)-(ry-py)*(sx-rx))/den,u=((rx-px)*(qy-py)-(ry-py)*(qx-px))/den;if(t>1e-9&&t<1-1e-9&&u>1e-9&&u<1-1e-9){points.push([px+t*(qx-px),py+t*(qy-py)]);cuts[a]++;cuts[b]++;}}
  // No three chords meet: every crossing point is a different point.
  for(let i=0;i<points.length;i++)for(let j=i+1;j<points.length;j++)assert.ok(Math.hypot(points[i][0]-points[j][0],points[i][1]-points[j][1])>0.01,'separate crossings for n = '+n);
  // Euler's formula for the drawing: V − E + F = 2, counting the outside as one face.
  const V=n+points.length,E=(n>=2?n:0)+cuts.reduce((t,c)=>t+c+1,0),regions=n===1?1:E-V+2-1;
  assert.deepEqual(calc(r,n),[n,regions,2**(n-1)],'n = '+n);
 }
 assert.deepEqual(calc(r,6).slice(1),[31,32]);assert.equal(calc(r,7)[1],r.target);
});

test('the coin model matches exact counts: exactly half gets rarer, the proportion settles, and the transfer counts 20 sequences',()=>{
 const t=d('tosses');assert.equal(t.answer,1);assert.equal(t.options.en[t.answer],'Less likely with 100');assert.equal(t.target,20);
 // Exact binomial coefficients with BigInt, computed apart from the model's running product of probabilities.
 const C=(n,k)=>{let r=1n;for(let i=0;i<k;i++)r=r*BigInt(n-i)/BigInt(i+1);return r;},near=(a,b,m)=>assert.ok(Math.abs(a-b)<1e-12,m+': '+a+' vs '+b);
 let prev=null;
 for(let n=t.range[0];n<=t.range[1];n+=t.range[2]){
  const total=Number(2n**BigInt(n)),half=C(n,n/2);let within=0n,gap2=0n;
  // Within 0.1 of one half: |k/n − 1/2| ≤ 1/10, that is 10|2k − n| ≤ 2n. gap2 is the sum of C(n, k)·|2k − n|, twice the total gap.
  for(let k=0;k<=n;k++){if(10*Math.abs(2*k-n)<=2*n)within+=C(n,k);gap2+=C(n,k)*BigInt(Math.abs(2*k-n));}
  const [m,pHalf,pWithin,gap]=calc(t,n);assert.equal(m,n);
  near(pHalf,Number(half)/total,'P(exactly half), n = '+n);near(pWithin,Number(within)/total,'P(40% to 60%), n = '+n);near(gap,Number(gap2)/total/2,'average gap, n = '+n);
  // The average gap equals (n/2)·P(exactly half), checked in whole numbers.
  assert.equal(gap2,BigInt(n)*half);
  if(prev){assert.ok(pHalf<prev[0],'exactly half is rarer at n = '+n);assert.ok(pWithin>prev[1],'40% to 60% is likelier at n = '+n);assert.ok(gap>prev[2],'the gap grows at n = '+n);}
  prev=[pHalf,pWithin,gap];
 }
 // Two more tosses multiply P(exactly half) by (n + 1)/(n + 2): C(n + 2, n/2 + 1)·(n + 2) = 4·C(n, n/2)·(n + 1).
 for(let n=2;n<=200;n+=2)assert.equal(C(n+2,n/2+1)*BigInt(n+2),4n*C(n,n/2)*BigInt(n+1),'n = '+n);
 // The values the explanation states, rounded as it rounds them.
 const at=(n,i,k)=>Number(calc(t,n)[i].toFixed(k));
 assert.equal(at(10,1,3),0.246);assert.equal(at(100,1,3),0.08);assert.equal(at(10,2,3),0.656);assert.equal(at(100,2,3),0.965);assert.equal(at(10,3,2),1.23);assert.equal(at(100,3,2),3.98);
 // The slider's step of 10 matters: P(0.4 ≤ heads/n ≤ 0.6) is not monotone over every n (it falls from 10 to 11), and the loop above checks the values the slider can reach.
 for(const lang of ['en'])for(const s of ['0.246','0.08 ','0.656','0.965','1.23','3.98','√n','(n + 1)/(n + 2)','4(n + 1)/(n + 2)'])assert.ok(t.explain[lang].includes(s),lang+' explanation states '+s);
 // Transfer: list all 64 sequences of 6 tosses, and the 16 of 4 tosses that the feedback compares with.
 const exactly=(n,h)=>[...Array(2**n).keys()].filter(s=>[...s.toString(2)].filter(b=>b==='1').length===h).length;
 assert.equal(exactly(6,3),t.target);assert.equal(exactly(4,2),6);assert.equal(t.target/64,0.3125);assert.equal(6/16*5/6,0.3125);
});

test('the binary-search model matches searches actually run on sorted lists, and the transfer and claim values agree',()=>{
 const d=D.find(x=>x.id==='halves');assert.equal(d.group,'cs');assert.equal(d.course,'courses/algorithms/');
 // Run the course's binary search for every target in a sorted list and keep the largest number of comparisons.
 const worst=n=>{let most=0;const probe=t=>{let low=0,high=n-1,c=0;while(low<=high){const mid=Math.floor((low+high)/2);c++;if(mid===t)return c;if(mid<t)low=mid+1;else high=mid-1;}return c;};for(let t=-1;t<=n;t+=n>20000?97:1)most=Math.max(most,probe(t));for(const t of [-1,n,n-1,0])most=Math.max(most,probe(t));return most;};
 for(let v=d.range[0];v<=d.range[1];v++){const [n,binary,linear]=calc(d,v);assert.equal(n,10**v);assert.equal(linear,n);assert.equal(binary,Math.floor(Math.log2(n))+1);if(v<=5)assert.equal(binary,worst(n),'n = '+n);}
 assert.deepEqual([calc(d,2)[1],calc(d,3)[1],calc(d,6)[1]],[7,10,20]);assert.equal(d.answer,1);assert.match(d.options.en[d.answer],/About 10/);
 // Transfer: 4,095 = 2^12 − 1 needs 12 comparisons, and one more name needs 13.
 assert.equal(worst(4095),d.target);assert.equal(worst(4096),13);
 for(const s of ['7','10','1,024','20','⌊log₂ n⌋ + 1'])assert.ok(d.explain.en.includes(s),'explanation states '+s);
});

test('the three-views model matches the panel built from its corners: the views’ squares add to the panel’s square, never their sum',()=>{
 const m=d('views');assert.equal(m.answer,1);assert.equal(m.subject,'Geometry');assert.equal(m.course,'courses/geometry/');
 // Area of a polygon from its corners in a plane (shoelace), and the distance between two corners.
 const area=pts=>Math.abs(pts.reduce((s,[a,b],i)=>{const [c,e]=pts[(i+1)%pts.length];return s+a*e-c*b;},0))/2,dist=(p,q)=>Math.hypot(p[0]-q[0],p[1]-q[1],p[2]-q[2]);
 let most=0;
 for(let i=0;i<=42;i++){const h=i/10;
  // The 3 m square stands on its lowest corner at (5, 5, 0) with its diagonal (3√2 long) in the upright plane x = y pointing at the
  // room's corner; its top corner is h up, and the other diagonal lies level, across that plane.
  const run=Math.sqrt(18-h*h)/Math.SQRT2,low=[5,5,0],top=[5-run,5-run,h],mid=[(5+top[0])/2,(5+top[1])/2,h/2],sq=[low,[mid[0]+1.5,mid[1]-1.5,h/2],top,[mid[0]-1.5,mid[1]+1.5,h/2]];
  for(let k=0;k<4;k++)assert.ok(Math.abs(dist(sq[k],sq[(k+1)%4])-3)<1e-9,'side at h = '+h);
  assert.ok(Math.abs(dist(sq[0],sq[2])-dist(sq[1],sq[3]))<1e-9,'equal diagonals at h = '+h);
  // It stays in the drawn room: 7 m along each wall and 4.8 m high.
  for(const [x,y,z] of sq)assert.ok(x>=0&&x<=7&&y>=0&&y<=7&&z>=0&&z<=4.8,'inside the room at h = '+h);
  const L=area(sq.map(([,y,z])=>[y,z])),R=area(sq.map(([x,,z])=>[x,z])),F=area(sq.map(([x,y])=>[x,y])),r=calc(m,h);
  for(const [got,want] of [[r[1],L],[r[2],R],[r[3],F],[r[4],L+R+F]])assert.ok(Math.abs(got-want)<1e-9,'views at h = '+h);
  assert.ok(Math.abs(r[5]-9)<1e-9&&Math.abs(L*L+R*R+F*F-81)<1e-9,'squares add to 81 at h = '+h);
  // The sum lies between the area and √3 times it, and is never below the largest view.
  assert.ok(r[4]>=9-1e-9&&r[4]<=9*Math.sqrt(3)+1e-9&&Math.max(L,R,F)<=9+1e-9);most=Math.max(most,r[4]);
 }
 assert.deepEqual(calc(m,4).map(x=>+x.toFixed(9)),[4,6,6,3,15,9]);assert.equal(+calc(m,0)[4].toFixed(9),9);assert.ok(most>15.5&&most<9*Math.sqrt(3));
 // The claim's numbers and the transfer: 13² − 3² − 4² = 144 = 12².
 assert.ok(/6 m² of that wall/.test(m.claim.en)&&/3 m² of the floor/.test(m.claim.en));assert.equal(m.target,Math.sqrt(13**2-3**2-4**2));
});

test('every fraction and root sign written in a question is drawn; only units keep their slash',()=>{
 const F=require('../assets/fractions.js');
 // The text a learner reads: everything but the item's id, subject, group, course link and its own quantity letters.
 const SKIP=new Set(['id','subject','group','course','quantities']);
 const strings=(v,path,out=[])=>{if(typeof v==='string')out.push([path,v]);else if(Array.isArray(v))v.forEach((x,i)=>strings(x,path+'['+i+']',out));else if(v&&typeof v==='object')for(const[k,x]of Object.entries(v))if(!SKIP.has(k))strings(x,path+'.'+k,out);return out;};
 // A unit written with letters keeps its slash (m/s, m/s², J/s). Any other slash, or a root sign, left as written is a miss.
 const UNIT=/^(m\/s²?|J\/s)$/;
 const misses=(s,letters)=>{const out=[];for(const p of F.pieces(s,false,letters)){
  if(p.kind==='root')out.push(...misses(p.inner,letters));if(p.kind!=='text')continue;const t=p.text;
  for(let i=0;i<t.length;i++){if(t[i]==='√')out.push(t.slice(i,i+14));if(t[i]!=='/')continue;
   const word=t.slice(0,i).match(/[A-Za-z]*$/)[0]+'/'+t.slice(i+1).match(/^[A-Za-z²]*/)[0];if(!UNIT.test(word))out.push(t.slice(Math.max(0,i-14),i+14));}
 }return out;};
 const found=D.flatMap(x=>strings(x,x.id).flatMap(([path,s])=>misses(s,x.quantities||'').map(m=>path+': '+m)));
 assert.deepEqual(found,[],'Write the fraction so it is drawn, or name its letters in the question\'s quantities.');
 // Each named letter is needed: without it, a fraction the question writes would keep its slash. A longer name is a
 // quantity with its subscript written after an underscore (R_eq), drawn with its subscript, and the question writes it.
 for(const x of D.filter(x=>x.quantities)){
  const names=x.quantities.split(' ');assert.match(x.quantities,/^[A-Za-z](_[A-Za-z0-9]+)?( [A-Za-z](_[A-Za-z0-9]+)?)*$/,x.id);
  for(const name of names){
   if(name.length>1)assert.ok(strings(x,x.id).some(([,s])=>F.symbols(s,x.quantities).some(y=>y.text===name)),x.id+' names '+name+' but never writes it');
   else assert.ok(strings(x,x.id).some(([,s])=>misses(s,names.filter(n=>n!==name).join(' ')).length),x.id+' names '+name+' but needs it in no fraction');
  }
 }
});
// The homepage's course cards read each course's questions from the course catalog, and the course pages read them from
// this data; the two must agree. A card links its one question; a course with several (Geometry) links the lab's list of
// them, which intuition/lab.js finds by the course folder in each question's link.
test('each course card on the homepage links its Intuition Lab question, or the lab\'s list when the course has several',()=>{
 const {COURSES}=require('../assets/course-catalog.js'),{card}=require('../scripts/build-course-home.cjs');
 const courseKey=new Function('return '+/function courseKey\(d\)\{[^}]*\}/.exec(require('node:fs').readFileSync(require('node:path').join(__dirname,'../intuition/lab.js'),'utf8'))[0])();
 for(const q of D)assert(Object.values(COURSES).some(c=>c.course===q.course),q.id+' names a course on the homepage');
 for(const[id,c]of Object.entries(COURSES)){
  const want=D.filter(q=>q.course===c.course);
  assert.deepEqual(c.intuitionQuestions||(c.intuition?[c.intuition.replace('intuition/#','')]:[]),want.map(q=>q.id),id);
  const links=[...card(id,c).matchAll(/<a class="intuition-link"[^>]*href="intuition\/#([a-z0-9=-]+)">([^<]*)<\/a>/g)].map(m=>[m[1],m[2]]);
  if(want.length<2){assert.deepEqual(links,want.map(q=>[q.id,'Test your intuition →']),id);continue;}
  assert.deepEqual(links,[['course='+id,'Test your intuition · '+want.length+' questions →']],id);
  assert.deepEqual(D.filter(q=>courseKey(q)===id).map(q=>q.id),want.map(q=>q.id),id+': the lab lists the same questions');
 }
});

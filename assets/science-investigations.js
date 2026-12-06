(function(root){
'use strict';
// Drawings of the classroom investigations suggested at the end of Integrated Science lessons. Each is drawn here in
// SVG, with no outside images, so it carries no third-party rights, works offline and follows the page's appearance.
// Objects are drawn to scale from typical real sizes, each drawing with its own scale bar; where something has to be
// enlarged to be seen (air particles, the Moon's disc), the drawing says so. The sizes used and the rules for any
// future photographs are in review/integrated-science-illustrations-20261115.md.
const M=typeof module==='object'&&module.exports?require('./course-models.js'):root.QuidenceCourseModels;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const INK='#263c5b',MUTED='#52647b',LINE='#8391a5',TEAL='#087f76',PURPLE='#6542c0',RED='#d64545',WATER='#cfe3f3';
// Red words are a little darker than red shapes, so they read at 4.5:1 on the page.
const RED_TEXT='#bf3a3a';
// Things in a scene are drawn in the course pictures' shared style (assets/course-models.js, art): an ink outline round
// every object and a light tint of its material inside. Purple and teal are kept for data, models and notes.
const A=M.art,{paint,tint,scene}=A;
const f1=n=>Number(n.toFixed(1));
// A label with mid is centred on y, as a reading in its display. A number with hang is a tick hung under an axis: on a
// phone it grows downwards, away from the axis, and only slides along it (data-gl-hang, data-gl-tick). A label with
// spots names other places for itself, tried when it cannot stay where it is drawn (data-gl-spots,
// assets/graph-labels.js).
const text=(x,y,t,o={})=>`<text x="${f1(x)}" y="${f1(y)}" font-size="${o.size||13}" ${o.anchor?`text-anchor="${o.anchor}"`:''} ${o.mid?'dominant-baseline="central"':''} ${o.bold?'font-weight="700"':''} ${o.hang?'data-gl-hang="" data-gl-tick=""':''} ${o.spots?`data-gl-spots="${esc(o.spots)}"`:''} fill="${o.fill||INK}">${esc(t)}</text>`;
// The disc is the number's badge: on a phone it grows with the number (assets/graph-labels.js).
const step=(n,x,y,t)=>`<circle cx="${x}" cy="${y-4}" r="9" fill="${TEAL}" data-gl-badge=""/>${text(x,y,String(n),{anchor:'middle',fill:'#ffffff',bold:true,size:12})}${text(x+15,y,t,{size:12})}`;
const arrow=(x1,y1,x2,y2,c=PURPLE)=>{const a=Math.atan2(y2-y1,x2-x1),h=8;return`<path d="M${f1(x1)} ${f1(y1)}L${f1(x2)} ${f1(y2)}" stroke="${c}" stroke-width="2.5"/><path d="M${f1(x2)} ${f1(y2)}L${f1(x2-h*Math.cos(a-0.45))} ${f1(y2-h*Math.sin(a-0.45))}M${f1(x2)} ${f1(y2)}L${f1(x2-h*Math.cos(a+0.45))} ${f1(y2-h*Math.sin(a+0.45))}" stroke="${c}" stroke-width="2.5"/>`;};
// A scale bar: length in pixels and its label in real units.
const scaleBar=(x,y,px,label)=>`<path d="M${f1(x)} ${f1(y)}h${f1(px)}M${f1(x)} ${f1(y-5)}v10M${f1(x+px)} ${f1(y-5)}v10" stroke="${INK}" stroke-width="2"/>`+text(x+px/2,y-8,label,{anchor:'middle',size:11,fill:MUTED});
function seeded(seed){let t=seed>>>0;return()=>{t=(t+0x6D2B79F5)>>>0;let r=Math.imul(t^(t>>>15),1|t);r^=r+Math.imul(r^(r>>>7),61|r);return((r^(r>>>14))>>>0)/4294967296;};}
// Lesson 2: the heating curve for 100 g of crushed ice from −10 °C, with 150 W reaching it.
const HEAT={mass:100,start:-10,power:150,ice:2.09,melt:334,water:4.18};
function heatingCurve(seconds){
 const{mass,start,power,ice,melt,water}=HEAT,e=power*seconds,e1=mass*ice*(0-start),e2=e1+mass*melt;
 return e<=e1?start+e/(mass*ice):e<=e2?0:(e-e2)/(mass*water);
}
// Lesson 10: where the Moon is one hour after sunset, for an observer at 34° N (Southern California) near an equinox,
// treating the Sun and Moon as on the celestial equator; the Moon moves about 12.2° east of the Sun each day.
const SKY={latitude:34,afterSunset:15,perDay:360/29.53};
function moonSky(day){
 const lat=SKY.latitude*Math.PI/180,ha=(90+SKY.afterSunset-SKY.perDay*day)*Math.PI/180;
 const alt=Math.asin(Math.cos(lat)*Math.cos(ha)),az=Math.atan2(Math.sin(ha),Math.cos(ha)*Math.sin(lat));
 return{altitude:alt*180/Math.PI,azimuth:az*180/Math.PI,lit:(1-Math.cos(2*Math.PI*day/29.53))/2};
}
// Each drawing returns [title, description, body]. The keys are lesson numbers (1-based). The things in a scene are
// wrapped in scene(); labels, scale bars, graphs and notes are drawn outside it.
const DRAWINGS={
 1:()=>{let b='',s='';
  // A microscope about 35 cm tall, at 6 px per cm: base, arm and focus knob, a lamp under the stage, the stage with a
  // slide on it, the objective, the tube and the eyepiece.
  const k=6,base=262,x0=40,h=cm=>base-cm*k;
  s+=A.band(`M${x0+14*k} ${h(3)}V${h(27)}q0-${3*k}-${4*k}-${4*k}h-${2*k}`,1.9*k,'plastic','butt');
  s+=`<rect x="${x0}" y="${h(3)}" width="${18*k}" height="${3*k}" rx="6" ${paint('plastic')}/><circle cx="${x0+14*k}" cy="${h(8)}" r="${1.3*k}" ${paint('steel',{w:1.5})}/>`;
  s+=`<rect x="${x0+5*k}" y="${h(5)}" width="${2.6*k}" height="${2*k}" rx="2" ${paint('steel',{w:1.4})}/><ellipse cx="${x0+6.3*k}" cy="${h(5)}" rx="${1.1*k}" ry="${0.35*k}" ${paint('bulb',{w:1.2})}/>`;
  s+=`<rect x="${x0+1*k}" y="${h(13)}" width="${12*k}" height="${1*k}" rx="1.5" ${paint('dark',{w:1.4})}/><rect x="${x0+2.5*k}" y="${h(13)-3}" width="${7.5*k}" height="3" ${paint('glass',{w:1.1})}/>`;
  s+=`<path d="M${x0+5.5*k} ${h(14)}h${1.6*k}l${0.4*k} -${4*k}h-${2.4*k}z" ${paint('steel',{w:1.4})}/><rect x="${x0+4.9*k}" y="${h(31)}" width="${2.8*k}" height="${13*k}" ${paint('plastic')}/><rect x="${x0+5.2*k}" y="${h(35)}" width="${2.2*k}" height="${4*k}" rx="2" ${paint('dark',{w:1.6})}/>`;
  // The view at 400×: a field of view 0.45 mm across, at 400 px per mm. Onion skin cells about 250 by 50 µm, stained
  // with iodine, with nuclei about 15 µm across.
  const cx=268,cy=140,R=90,u=0.4;s+=`<defs><clipPath id="inv-fov"><circle cx="${cx}" cy="${cy}" r="${R}"/></clipPath></defs><circle cx="${cx}" cy="${cy}" r="${R}" ${tint('#fbf8ec')}/><g clip-path="url(#inv-fov)">`;
  for(let r=0;r<10;r++)for(let c=-1;c<3;c++){const w=250*u,ht=50*u,x=cx-R+c*w-(r%2)*w*0.45,y=cy-R+r*ht;s+=`<rect x="${f1(x)}" y="${f1(y)}" width="${w}" height="${ht}" fill="#f5ebc4" stroke="#86763a"/><circle cx="${f1(x+w*0.6)}" cy="${f1(y+ht/2)}" r="${7.5*u}" fill="#86763a"/>`;}
  s+=`</g><circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="${A.INK}" stroke-width="3"/>`;
  b+=scene(s)+scaleBar(x0,286,10*k,'10 cm')+text(x0+6*k,h(13)+20,'slide',{anchor:'middle',size:11,fill:MUTED});
  b+=scaleBar(cx-20,cy+R+26,100*u,'100 µm')+text(cx,22,'at 400×: about 0.45 mm across',{anchor:'middle',size:12,fill:TEAL});
  b+=step(1,372,90,'Field width:')+text(387,106,'0.45 mm at 400×',{size:11,fill:MUTED})+step(2,372,150,'Cells across it:')+text(387,166,'about 9',{size:11,fill:MUTED})+step(3,372,210,'Cell width:')+text(387,226,'0.45 ÷ 9 = 0.05 mm',{size:11,fill:MUTED});
  return['Measuring onion skin cells','To scale, with scale bars. A light microscope about 35 cm tall, with a lamp under its stage and a slide on the stage. The circular field of view at 400 times, about 0.45 mm across, showing onion skin cells about 250 by 50 micrometers, stained yellow-brown, each with a nucleus about 15 micrometers across. About 9 cells fit across the field, so each is about 0.05 mm wide.',b];},
 2:()=>{let b='',s='';
  // At 6 px per cm: a hot plate 18 cm wide with a heating plate, a control panel, a knob and a light that shows it is
  // on; a 250 mL beaker 7 cm wide and 9.5 cm tall, with a spout and a mark every 50 mL, holding ice pieces about 1.5 cm
  // and a little meltwater; a 30 cm thermometer and a 20 cm stirring rod leaning in it.
  const k=6,floor=262,x0=36,W=18*k,top=floor-9*k;
  s+=`<rect x="${x0+1.5*k}" y="${floor-0.6*k}" width="${2.2*k}" height="${0.6*k}" rx="1.5" fill="${A.MATERIAL.dark}"/><rect x="${x0+W-3.7*k}" y="${floor-0.6*k}" width="${2.2*k}" height="${0.6*k}" rx="1.5" fill="${A.MATERIAL.dark}"/>`;
  s+=`<rect x="${x0}" y="${top}" width="${W}" height="${8.4*k}" rx="${0.9*k}" ${paint('plastic')}/><rect x="${x0+1.1*k}" y="${top+2.1*k}" width="${W-2.2*k}" height="${4.2*k}" rx="${0.5*k}" ${paint('panel',{w:1.2})}/>`;
  const kx=x0+W-3.6*k,ky=top+4.2*k;s+=`<circle cx="${kx}" cy="${ky}" r="${1.45*k}" ${paint('#ffffff',{w:1.6})}/><path d="M${kx} ${ky}l${f1(0.8*k)} -${f1(0.8*k)}" stroke="${A.INK}" stroke-width="2" stroke-linecap="round"/>`;
  s+=`<circle cx="${x0+3*k}" cy="${ky}" r="${0.5*k}" ${paint('red',{w:1})}/><rect x="${x0+1*k}" y="${top-0.7*k}" width="${W-2*k}" height="${0.8*k}" rx="2" fill="${A.MATERIAL.dark}"/>`;
  const bw=7*k,bh=9.5*k,bx=x0+5.5*k,by=top-0.7*k,r=0.5*k;
  const vessel=`M${f1(bx-0.45*k)} ${f1(by-bh-0.25*k)}L${bx} ${f1(by-bh+0.3*k)}V${f1(by-r)}Q${bx} ${by} ${f1(bx+r)} ${by}H${f1(bx+bw-r)}Q${bx+bw} ${by} ${bx+bw} ${f1(by-r)}V${f1(by-bh+0.1*k)}L${f1(bx+bw+0.25*k)} ${f1(by-bh-0.1*k)}`;
  s+=A.glassBack(vessel+'Z')+`<path d="M${bx+1.2} ${f1(by-0.9*k)}H${bx+bw-1.2}V${f1(by-r)}Q${bx+bw-1.2} ${by-1.2} ${f1(bx+bw-r)} ${by-1.2}H${f1(bx+r)}Q${bx+1.2} ${by-1.2} ${bx+1.2} ${f1(by-r)}Z" ${tint('water')}/>`;
  const rr=seeded(7);for(let i=0;i<13;i++){const cx=bx+0.9*k+rr()*(bw-1.8*k),cy=by-1.1*k-((i*0.43)%1)*4.6*k-rr()*0.4*k,rad=(0.55+rr()*0.3)*k;let d='';
   for(let j=0;j<6;j++){const a=j/6*Math.PI*2+rr()*0.6,q=rad*(0.75+rr()*0.35);d+=(j?'L':'M')+f1(cx+q*Math.cos(a))+' '+f1(cy+q*Math.sin(a)*0.85);}
   s+=`<path d="${d}Z" ${tint('ice',`stroke="${A.MATERIAL.iceEdge}" stroke-width="1" stroke-linejoin="round"`)}/>`;}
  s+=A.rod(bx+1.8*k,by-0.7*k,20,-14,k)+A.thermometer(bx+4.4*k,by-1.1*k,30,8,k,2.2);
  for(const ml of[50,100,150,200])s+=`<path d="M${bx+0.7*k} ${f1(by-ml/38.5*k)}h${f1(ml%100?0.7*k:1.2*k)}" stroke="${A.INK}" stroke-width="1"/>`;
  s+=A.glassFront(vessel,`M${f1(bx+bw-1*k)} ${f1(by-bh+1.4*k)}V${f1(by-1.6*k)}`);
  b+=scene(s)+scaleBar(x0,288,10*k,'10 cm')+text(132,24,'Stir; record every 30 s.',{size:12,fill:MUTED});
  // The expected graph for 100 g of ice and 150 W, drawn from the model above: 0–6 minutes, −10 to 40 °C.
  const gx=262,gw=228,gy=222,gh=170,X=t=>gx+t/360*gw,Y=T=>gy-(T+10)/50*gh;
  b+=`<path d="M${gx} ${gy}H${gx+gw}M${gx} ${gy}V${gy-gh}" stroke="${LINE}"/>`;
  for(const T of[-10,0,20,40])b+=`<path d="M${gx-4} ${f1(Y(T))}h4" stroke="${LINE}"/>`+text(gx-7,Y(T)+4,T+' °C',{anchor:'end',size:11,fill:MUTED});
  // Bare minutes under the axis and its name under them: "0 min 2 min 4 min 6 min", grown to 12 px on a phone, run
  // together. On a phone the name moves over the end of the axis, under the curve, if the safety note below it leaves
  // no room.
  for(const m of[0,2,4,6])b+=`<path d="M${f1(X(m*60))} ${gy}v4" stroke="${LINE}"/>`+text(X(m*60),gy+16,String(m),{anchor:'middle',size:11,fill:MUTED,hang:true});
  b+=text(gx+gw,gy+30,'minutes',{anchor:'end',size:11,fill:MUTED,spots:`${gx+gw} ${gy-6} end`});
  let d='';for(let t=0;t<=348;t+=3)d+=(t?'L':'M')+f1(X(t))+' '+f1(Y(heatingCurve(t)));b+=`<path d="${d}" fill="none" stroke="${PURPLE}" stroke-width="3"/>`;
  b+=text(X(125),Y(0)-8,'melting: about 4 minutes',{anchor:'middle',size:11,fill:PURPLE})+text(gx+4,gy-gh-8,'100 g of ice, 150 W reaching it',{size:11,fill:MUTED});
  b+=text(262,280,'With an adult. Wear goggles:',{size:12,fill:RED_TEXT})+text(262,295,'the hot plate stays hot.',{size:12,fill:RED_TEXT});
  return['Heating crushed ice','To scale, with a 10 cm scale bar. A 250 mL beaker of crushed ice and a little meltwater on a hot plate that is switched on, with a 30 cm thermometer and a glass stirring rod leaning in it. Beside it, the graph expected for 100 g of ice from −10 °C if 150 W reaches it: a few seconds to warm to 0 °C, about 4 minutes flat at 0 °C while the ice melts, then about 2 minutes to reach 40 °C. Safety: work with an adult and wear goggles.',b];},
 5:()=>{let b='',s='';
  // At 7 px per cm: a 500 mL bottle 21 cm tall and 6.5 cm wide standing in a bowl 22 cm wide, with water 7 cm deep.
  // Warming the bottle's air from 20 °C to 60 °C makes it about 14% bigger, about 70 mL more: enough to fill the
  // balloon to about 5 cm across. Cooling it to 0 °C makes it about 7% smaller, so the balloon is pulled into the neck.
  const k=7,floor=252,setup=(x,hot)=>{
   const bowl=`M${x-11*k} ${floor-9*k}L${x-10*k} ${floor-1*k}Q${x-10*k} ${floor} ${x-9*k} ${floor}H${x+9*k}Q${x+10*k} ${floor} ${x+10*k} ${floor-1*k}L${x+11*k} ${floor-9*k}`;
   let g=A.glassBack(bowl+'Z');
   const w=6.5*k,top=floor-21*k,neck=2.5*k;
   g+=`<path d="M${x-w/2} ${floor-0.5*k}V${top+6*k}q0-${2.5*k} ${(w-neck)/2} -${3.5*k}V${top}h${neck}v${2.5*k}q${(w-neck)/2} ${1*k} ${(w-neck)/2} ${3.5*k}V${floor-0.5*k}z" ${paint('glass')}/>`;
   // The balloon: blown up over the mouth when hot, sucked into the neck when cold.
   g+=hot?`<path d="M${x-neck/2+1} ${top}C${x-3.2*k} ${top-1.2*k} ${x-2.8*k} ${top-5*k} ${x} ${top-5*k}C${x+2.8*k} ${top-5*k} ${x+3.2*k} ${top-1.2*k} ${x+neck/2-1} ${top}Z" ${paint('rubber',{w:1.6})}/>`:`<path d="M${x-neck/2} ${top}q${neck/2} ${1.5*k} ${neck} 0z" ${paint('rubber',{w:1.4})}/>`;
   g+=`<path d="M${x-neck/2-2} ${top}h${neck+4}" stroke="${A.INK}" stroke-width="3" stroke-linecap="round"/>`;
   // The water in front of the bottle, so its lower part shows through.
   g+=`<path d="M${f1(x-10.75*k)} ${floor-7*k}L${x-10*k} ${floor-1*k}Q${x-10*k} ${floor} ${x-9*k} ${floor}H${x+9*k}Q${x+10*k} ${floor} ${x+10*k} ${floor-1*k}L${f1(x+10.75*k)} ${floor-7*k}Z" ${tint(hot?'hotWater':'water','fill-opacity=".6"')}/><path d="M${f1(x-10.75*k)} ${floor-7*k}H${f1(x+10.75*k)}" stroke="${A.MATERIAL.waterTop}" stroke-width="1.5" data-tint=""/>`;
   g+=A.glassFront(bowl,`M${f1(x+10.4*k)} ${floor-7.5*k}L${f1(x+9.8*k)} ${floor-2*k}`);
   const pts=[[x-8,floor-16*k],[x+9,floor-12*k],[x-6,floor-8*k],[x+8,floor-4*k],[x-9,floor-19*k]],len=hot?13:6;
   let p='';for(const[i,[px,py]]of pts.entries()){const a=i*1.3;p+=`<circle cx="${px}" cy="${f1(py)}" r="3.5" fill="${TEAL}"/><path d="M${px} ${f1(py)}l${f1(len*Math.cos(a))} ${f1(len*Math.sin(a))}" stroke="${TEAL}" stroke-width="2"/>`;}
   return scene(g)+p+text(x,floor+18,hot?'hot water, about 60 °C':'ice water, about 0 °C',{anchor:'middle',size:12,fill:hot?RED_TEXT:'#2f6ea8'});};
  b+=setup(130,true)+setup(390,false);
  // On a phone the two bowl labels fill the bottom row, so the note on the particles sits between the bottles and the
  // scale bar under the labels.
  b+=text(130,26,'balloon about 5 cm across',{anchor:'middle',size:12,fill:MUTED})+text(390,62,'pulled into the neck',{anchor:'middle',size:12,fill:MUTED});
  b+=text(260,150,'air particles',{anchor:'middle',size:11,fill:MUTED})+text(260,178,'enlarged',{anchor:'middle',size:11,fill:MUTED})+scaleBar(225,312,10*k,'10 cm');
  return['A balloon on a bottle','To scale, with a 10 cm scale bar; the air particles are enlarged. A 500 mL bottle 21 cm tall with a balloon over its mouth, standing in a bowl of water. In hot water at about 60 °C the air expands by about 14%, about 70 mL, enough to blow the balloon up to about 5 cm across; the particles have long motion arrows. In ice water the air shrinks by about 7% and the balloon is pulled into the neck; the arrows are short.',b,{height:322}];},
 6:()=>{let b='';
  // At 8 px per cm: kitchen scales with 18 cm bodies and 16 cm platforms, and 500 mL soda bottles 22 cm tall and 6.5 cm
  // wide holding 200 mL of water and half a tablet, fizzing. Readings are examples: about 27 g of bottle and cap, 200 g
  // of water and half a 3.2 g tablet. The display holds its reading (data-gl-within), and is wide enough for it at a
  // phone's label size.
  const k=8,floor=250,setup=(x,capped,reading)=>{
   let g=`<rect x="${x-9*k}" y="${floor-3*k}" width="${18*k}" height="${3*k}" rx="4" ${paint('plastic')}/><rect x="${x-8*k}" y="${floor-3.5*k}" width="${16*k}" height="${0.5*k}" rx="1.5" ${paint('steel',{w:1.2})}/>`+A.display(x-5.5*k,floor-2.6*k,11*k,2.2*k);
   const w=6.5*k,base=floor-3.5*k,top=base-22*k,neck=2.5*k;
   const bottle=`M${x-w/2} ${base}V${top+8*k}q0-${3*k} ${(w-neck)/2} -${5.5*k}V${top}h${neck}v${2.5*k}q${(w-neck)/2} ${2.5*k} ${(w-neck)/2} ${5.5*k}V${base}z`;
   g+=A.glassBack(bottle)+`<path d="M${x-w/2+2} ${base-1}V${base-6.6*k}h${w-4}V${base-1}z" ${tint('water')}/><path d="M${x-w/2+2} ${base-6.6*k}h${w-4}" stroke="${A.MATERIAL.waterTop}" stroke-width="1.5" data-tint=""/>`;
   g+=`<path d="M${x-1.6*k} ${base-1.5}a${1.6*k} ${0.5*k} 0 0 1 ${3.2*k} 0z" ${tint('#ffffff',`stroke="${A.MATERIAL.steel}" stroke-width="1"`)}/>`;
   for(let i=0;i<7;i++)g+=`<circle cx="${x-w/2+6+(i*9)%(w-12)}" cy="${base-1.2*k-(i*13)%(5*k)}" r="2.5" ${tint('#ffffff',`stroke="${A.MATERIAL.waterTop}"`)}/>`;
   g+=A.glassFront(bottle,`M${f1(x+w/2-0.8*k)} ${top+8.5*k}V${base-1.2*k}`);
   // The cap; or, with it off, carbon dioxide leaving the mouth (drawn as bubbles, though the gas cannot be seen).
   g+=capped?`<rect x="${x-neck/2-2}" y="${top-1.2*k}" width="${neck+4}" height="${1.2*k}" rx="2" ${paint('red',{w:1.4})}/>`:[[-3,-8,3],[5,-16,2.5],[-6,-25,3.5],[4,-33,2.5],[-2,-42,3]].map(([dx,dy,r])=>`<circle cx="${x+dx}" cy="${top+dy}" r="${r}" fill="#ffffff" stroke="${MUTED}" stroke-width="1.2"/>`).join('');
   return scene(g)+text(x,floor-1.5*k,reading,{anchor:'middle',mid:true,bold:true,size:12,fill:A.MATERIAL.lcdText})+(capped?'':text(x+20,top-26,'gas escapes',{size:12,fill:MUTED}));};
  b+=setup(130,true,'228.6 g')+text(130,270,'capped: no change',{anchor:'middle',size:12});
  b+=setup(390,false,'228.4 g')+text(390,270,'open: 0.2 g lighter after',{anchor:'middle',size:12});
  b+=scaleBar(225,294,10*k,'10 cm');
  return['Mass before and after a reaction','To scale, with a 10 cm scale bar. Two 500 mL soda bottles with 200 mL of water and half an antacid tablet fizzing in it, each on a kitchen scale. The capped bottle reads 228.6 g before and after the fizzing. The open bottle lets carbon dioxide escape, drawn as bubbles leaving its mouth, and reads about 0.2 g less after. The readings are examples.',b];},
 9:()=>{let b='',s='';
  // At 2.2 px per cm: a 1 m ramp board leaning on a stack of books 30 cm high (the 10 and 20 cm positions dashed), a
  // toy car 7.5 cm long, a paper cup 9 cm tall and a meter stick. At this scale the car is 16 px long, so an inset
  // shows the car and the cup three times larger.
  const k=2.2,floor=232,x0=66,len=100,bookW=9*k;
  // A toy car len cm long at k px per cm, its rear wheel's contact point at (cx, cy), tilted by deg: body, cabin with
  // windows, two wheels.
  const car=(cx,cy,k,deg)=>{let g=`<g transform="rotate(${deg} ${f1(cx)} ${f1(cy)})">`;
   g+=`<path d="M${f1(cx+0.3*k)} ${f1(cy-1.1*k)}h${f1(6.9*k)}q${f1(0.3*k)} 0 ${f1(0.3*k)} -${f1(0.4*k)}v-${f1(0.9*k)}q0 -${f1(0.35*k)} -${f1(0.5*k)} -${f1(0.45*k)}l-${f1(1.1*k)} -${f1(0.2*k)}l-${f1(1.1*k)} -${f1(1.3*k)}h-${f1(2.6*k)}l-${f1(1.3*k)} ${f1(1.3*k)}h-${f1(0.9*k)}q-${f1(0.4*k)} 0 -${f1(0.4*k)} ${f1(0.4*k)}v${f1(1.2*k)}q0 ${f1(0.4*k)} ${f1(0.3*k)} ${f1(0.4*k)}z" ${paint('red',{w:k>4?1.6:1.2})}/>`;
   g+=`<path d="M${f1(cx+2.6*k)} ${f1(cy-2.8*k)}h${f1(1.1*k)}v${f1(1.0*k)}h-${f1(1.9*k)}z M${f1(cx+4.0*k)} ${f1(cy-2.8*k)}h${f1(1.1*k)}l${f1(0.9*k)} ${f1(1.0*k)}h-${f1(2.0*k)}z" ${tint('window')}/>`;
   for(const wx of[1.6,5.8])g+=`<circle cx="${f1(cx+wx*k)}" cy="${f1(cy-0.95*k)}" r="${f1(0.95*k)}" fill="${A.MATERIAL.tyre}"/><circle cx="${f1(cx+wx*k)}" cy="${f1(cy-0.95*k)}" r="${f1(0.38*k)}" ${tint('hub')}/>`;
   return g+'</g>';};
  // A paper cup 9 cm tall, 8 cm across the mouth and 5.5 cm at the base, its base's left end at (x, y): rolled rim and
  // a printed band.
  const cup=(x,y,k)=>`<path d="M${f1(x)} ${y}L${f1(x-1.25*k)} ${f1(y-9*k)}H${f1(x+6.75*k)}L${f1(x+5.5*k)} ${y}Z" ${paint('paper',{w:1.4})}/><path d="M${f1(x-0.55*k)} ${f1(y-5.8*k)}L${f1(x-0.85*k)} ${f1(y-7.3*k)}H${f1(x+6.35*k)}L${f1(x+6.05*k)} ${f1(y-5.8*k)}Z" ${tint('#cfe0ef')}/><rect x="${f1(x-1.55*k)}" y="${f1(y-9.55*k)}" width="${f1(8.6*k)}" height="${f1(0.8*k)}" rx="${f1(0.4*k)}" ${paint('paper',{w:1.2})}/>`;
  let y=floor;[4,3.5,3,4,3.5,4,3.5,4.5].forEach((t,i)=>{const h=t*k,off=(i%3-1)*0.6*k;
   s+=`<rect x="${f1(x0-bookW+off)}" y="${f1(y-h)}" width="${f1(bookW)}" height="${f1(h)}" rx="1" ${paint(['#dbe4f0','#efdcc0','#dfead6','#f0d9d9','#e4dcef','#d9ebe9'][i%6],{w:1.1})}/>`;y-=h;});
  for(const[i,hcm]of[10,20,30].entries()){const run=Math.sqrt(len*len-hcm*hcm)*k,t=floor-hcm*k;
   if(i<2)s+=`<path d="M${x0} ${f1(t)}L${f1(x0+run)} ${floor}" stroke="${LINE}" stroke-width="1.5" stroke-dasharray="5 4"/>`;
   b+=text(x0-bookW-6,t+4,hcm+' cm',{anchor:'end',size:11,fill:MUTED});}
  // The ramp board, 1.5 cm thick, its top end on the books; the car 8 cm down it from the top.
  const a=Math.asin(30/len),run=Math.sqrt(len*len-900)*k,th=1.5*k,nx=Math.sin(a)*th,ny=Math.cos(a)*th;
  s+=`<path d="M${x0-2} ${f1(floor-30*k)}L${f1(x0+run)} ${floor}L${f1(x0+run-nx-th*0.2)} ${floor}L${f1(x0-2-nx)} ${f1(floor-30*k+ny)}Z" ${paint('wood',{w:1.4})}/>`;
  s+=car(x0+8*Math.cos(a)*k,floor-30*k+8*Math.sin(a)*k,k,f1(a*180/Math.PI));
  s+=`<path d="M20 ${floor}H505" stroke="${A.INK}" stroke-width="2"/>`;
  const cx=x0+run+4;s+=cup(cx,floor,k);
  s+=`<rect x="${f1(cx)}" y="${floor+5}" width="${100*k}" height="${2.6*k}" rx="1" ${paint('ruler',{w:1.2})}/>`;for(let i=0;i<=10;i++)s+=`<path d="M${f1(cx+i*10*k)} ${floor+5}v${i%5?3.5:5.5}" stroke="${A.INK}" stroke-width="1"/>`;
  // The inset, three times larger: the car rolling on the floor just before it reaches the cup. A dashed line joins
  // it to the cup in the main drawing.
  const K=3*k,IX=250,IY=12,IW=256,IH=120,IF=IY+IH-20;
  s+=`<path d="M${f1(cx+2.75*k)} ${f1(floor-10*k)}V${IY+IH}" stroke="${LINE}" stroke-width="1.5" stroke-dasharray="4 3"/><rect x="${IX}" y="${IY}" width="${IW}" height="${IH}" rx="4" ${paint('#ffffff',{w:1.5,edge:LINE})}/>`;
  s+=`<path d="M${IX+8} ${IF}H${IX+IW-8}" stroke="${A.INK}" stroke-width="2"/>`+car(IX+50,IF,K,0)+cup(IX+112,IF,K);
  s+=`<path d="M${IX+22} ${f1(IF-1.6*K)}h20M${IX+16} ${f1(IF-2.6*K)}h20" stroke="${MUTED}" stroke-width="1.5" stroke-linecap="round" data-tint=""/>`;
  b=scene(s)+b;
  b+=text(IX+10,IY+20,'3 times larger',{size:11,fill:MUTED})+scaleBar(IX+IW-16-5*K,IF-12,5*K,'5 cm');
  b+=arrow(cx+10*k,floor-12*k,cx+40*k,floor-12*k,PURPLE)+text(cx+25*k,floor-15*k,'slides',{anchor:'middle',size:12,fill:PURPLE});
  b+=text(cx+50*k,floor+30,'how far the cup slides',{anchor:'middle',size:12,fill:MUTED});
  b+=scaleBar(x0,286,20*k,'20 cm')+text(x0+25*k+8,290,'car 7.5 cm, cup 9 cm tall',{size:11,fill:MUTED});
  return['A toy car hits a cup','To scale, with a 20 cm scale bar. A 1 m ramp board leaning on a stack of books 30 cm high, with the 10 and 20 cm positions dashed, a toy car 7.5 cm long at the top, a paper cup 9 cm tall on the floor at the bottom, and a meter stick to measure how far the cup slides. An inset shows the car and the cup three times larger, with a 5 cm scale bar.',b];},
 10:()=>{let b='',s='';
  // The southern half of the sky, east (left) to west (right), with altitude and direction on the same angular scale,
  // 2.6 px per degree. The Moon is about 0.5° across, which would be 1.3 px; it is drawn 12 times larger.
  const k=2.6,cx=260,hz=230,X=az=>cx+az*k,Y=alt=>hz-alt*k,SKY='#22314d';
  b+=`<rect x="0" y="0" width="520" height="300" fill="${SKY}"/>`;let moons='',names='';
  // Rooftops and trees along the horizon, the ground, and the glow where the Sun has set.
  s+=`<path d="M${X(70)} ${hz}H520" stroke="#e8a35c" stroke-width="5" opacity=".6" data-tint=""/><rect x="0" y="${hz}" width="520" height="${300-hz}" ${tint('#1b2638')}/>`;
  s+=`<path d="M0 ${hz}V${hz-6}h30l9-7l9 7h14V${hz-4}q8-12 16 0h40l12-8l12 8h22V${hz}ZM300 ${hz}q6-14 12 0q6-10 12 0h26v-8h20v8h40q7-12 14 0Z" ${tint('#121a28')}/>`;
  s+=`<path d="M0 ${hz}H520" stroke="#6f83a3" stroke-width="1.5"/>`;b+=scene(s,SKY);
  // The directions hang under their short ticks (data-gl-hang): grown to 12 px on a phone, they grow downwards, so their
  // tall letters stay clear of the ticks. East and west start at the picture's edges, so that on a phone they keep
  // apart from southeast and southwest.
  for(const[az,l]of[[-90,'east'],[-45,'southeast'],[0,'south'],[45,'southwest'],[90,'west']])b+=`<path d="M${f1(X(az))} ${hz}v4" stroke="#9fb6cf"/>`+text(az===-90?4:az===90?516:X(az),hz+20,l,{anchor:az===-90?'start':az===90?'end':'middle',size:11,fill:'#d8deea'}).replace('<text ','<text data-gl-hang="" ');
  for(const alt of[20,40,60])b+=`<path d="M0 ${f1(Y(alt))}H520" stroke="#3a4a66" stroke-dasharray="3 5"/>`+text(4,Y(alt)-3,alt+'° up',{size:11,fill:'#9fb6cf'});
  // Each Moon is lit toward the Sun, which has set in the west (right); its unlit part is drawn faintly.
  for(const day of[3,5,7,9,11]){const v=moonSky(day),x=X(v.azimuth),y=Y(v.altitude),r=7.8,rx=r*Math.abs(1-2*v.lit),gib=v.lit>.5;
   moons+=`<circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" ${tint('#3a4a66')}/><path d="M${f1(x)} ${f1(y-r)}A${r} ${r} 0 0 1 ${f1(x)} ${f1(y+r)}A${f1(rx)} ${r} 0 0 ${gib?1:0} ${f1(x)} ${f1(y-r)}Z" fill="#f4f1d0"/>`;
   names+=text(x,y+r+14,'day '+day,{anchor:'middle',size:11,fill:'#d8deea'});}
  b+=scene(moons,SKY)+names;
  // The caption under the picture opens with the scale ("Angles to scale; the Moon drawn 12 times larger than it
  // looks"), so the picture no longer repeats it at its foot, where on a 320 px phone its circled letter ran off the
  // picture.
  b+=text(260,22,'one hour after sunset, facing south, 34° N',{anchor:'middle',size:12,fill:'#d8deea'});
  return['Watching the Moon each evening','Angles to scale; the Moon drawn 12 times larger than it looks. The southern half of the sky one hour after sunset, above rooftops and trees, for Southern California near an equinox, on days 3, 5, 7, 9 and 11 after new moon. The Moon starts as a thin crescent low in the west-southwest, lit toward the set Sun, and each evening appears farther east and higher, then lower in the southeast, more fully lit.',b];},
 11:()=>{let b='',s='';
  // At 8 px per cm: two letter-size sheets (27.9 by 21.6 cm) and hole-punch dots 6.4 mm across. Each sheet started with
  // 50 dots of each color; the counts left are an example. Each dot has an edge that stands out from its own sheet,
  // even where its color matches the sheet.
  const k=8,w=27.9*k,h=21.6*k,sheet=(x,dark,keepDark,keepLight)=>{const fill=dark?'#2e3440':'#efe6cf',r=seeded(dark?3:8);
   let g=`<rect x="${x}" y="32" width="${f1(w)}" height="${f1(h)}" rx="3" ${paint(fill,{w:1.5})}/><g data-ground="${fill}">`;
   const dot=isDark=>{const px=x+8+r()*(w-16),py=40+r()*(h-16);return`<circle cx="${f1(px)}" cy="${f1(py)}" r="${f1(0.32*k)}" fill="${isDark?'#3b3f47':'#f6f1e2'}" stroke="${dark?(isDark?'#8a93a3':'#b9ad8a'):(isDark?'#14161a':'#857850')}"/>`;};
   for(let i=0;i<keepDark;i++)g+=dot(true);for(let i=0;i<keepLight;i++)g+=dot(false);return g+'</g>';};
  s+=sheet(16,true,44,11)+sheet(16+w+22,false,13,45);b+=scene(s);
  // Each sheet's name over it and what is left under it: on one line, at 12 px on a phone, they are wider than a sheet.
  b+=text(16+w/2,24,'dark sheet',{anchor:'middle',size:12})+text(38+w*1.5,24,'light sheet',{anchor:'middle',size:12});
  b+=text(16+w/2,226,'44 dark, 11 light',{anchor:'middle',size:12})+text(38+w*1.5,226,'13 dark, 45 light',{anchor:'middle',size:12});
  // The steps sit low enough that, listed under the picture on a phone, their marker fits beside the first badge, under
  // the dark sheet's count grown to 12 px; the picture is 306 units tall, so the second badge still has room to grow.
  b+=step(1,26,262,'Scatter 50 dark and 50 light dots on each sheet.')+step(2,26,288,'Pick dots for 10 s, then count what is left.');
  b+=scaleBar(400,268,10*k,'10 cm');
  return['Dots that match their background','To scale, with a 10 cm scale bar. Two letter-size sheets, one dark and one light, each started with 50 dark and 50 light hole-punch dots 6.4 mm across. After a partner picks dots for 10 seconds, the dark sheet has 44 dark and 11 light dots left, and the light sheet 13 dark and 45 light: the dots that match the sheet survive. The counts are an example.',b,{height:306}];},
 12:()=>{let b='',s='';
  // Phones drawn at true proportions (7 by 15 cm, at 3 px per cm), each recording: a screen with a red record dot and a
  // speaker slot. The waves are graphs of the sound, not objects.
  const k=3,wave=(x,y,noise)=>{let d=`M${x} ${y}`;for(let i=1;i<=60;i++){const t=i/60,n=noise*Math.sin(i*7.3)*Math.cos(i*3.1);d+=`L${f1(x+t*55)} ${f1(y-14*Math.sin(t*4*Math.PI)+n*10)}`;}return`<path d="${d}" fill="none" stroke="${PURPLE}" stroke-width="2"/>`;};
  const phone=(x,y)=>`<rect x="${x}" y="${y}" width="${7*k}" height="${15*k}" rx="4" ${paint('dark',{w:1.5})}/><rect x="${x+2}" y="${y+5}" width="${7*k-4}" height="${15*k-10}" rx="1.5" ${tint('screen')}/><path d="M${x+7} ${y+2.6}h${7*k-14}" stroke="#8a97a8" stroke-width="1.2" stroke-linecap="round" data-tint=""/><circle cx="${x+3.5*k}" cy="${y+10*k}" r="3" ${tint('red')}/>`;
  // A file of numbers: a page with its corner folded.
  const file=x=>`<path d="M${x} 184H${x+82}L${x+96} 198V248H${x}Z" ${paint('paper',{w:1.5})}/><path d="M${x+82} 184V198H${x+96}" fill="none" stroke="${A.INK}" stroke-width="1.2" stroke-linejoin="round"/>`;
  b+=text(20,36,'Analog: play it aloud and record again',{bold:true,size:13});
  for(let i=0;i<4;i++){const x=20+i*125;s+=phone(x,54);b+=wave(x+30,76,i*0.9);if(i<3)b+=arrow(x+92,76,x+118,76,LINE);b+=text(x+50,122,['original','copy 1','copy 2','copy 3'][i],{anchor:'middle',size:12,fill:MUTED});}
  b+=text(20,170,'Digital: copy the file of numbers',{bold:true,size:13});
  // One number a line, the lines 30 units apart: on a phone, at 12 px, two numbers on a line are wider than the file.
  for(let i=0;i<4;i++){const x=20+i*125;s+=file(x);b+=text(x+48,210,'0.00,',{anchor:'middle',size:11})+text(x+48,238,'0.25 …',{anchor:'middle',size:11});if(i<3)b+=arrow(x+100,216,x+122,216,LINE);b+=text(x+48,268,['original','copy 1','copy 2','copy 3'][i],{anchor:'middle',size:12,fill:MUTED});}
  b=scene(s)+b+text(260,300,'each analog copy adds noise; each digital copy is exact',{anchor:'middle',size:12,fill:MUTED});
  return['Copying a recording','A diagram, not a scene: the phones are drawn at true proportions, and the waves are graphs of the sound. Top: a sound recorded on a phone, played aloud and recorded again three times; the wave gets noisier with each copy. Bottom: the same recording stored as a file of numbers and copied three times; every copy holds the same numbers.',b,{height:312}];},
 16:()=>{let b='',s='';
  // At 24 px per cm: quarters 2.43 cm across, with a rim, and a 3 by 5 inch card (12.7 by 7.6 cm), ruled, with a red
  // margin line.
  const k=24,coin=(x,y)=>`<circle cx="${x}" cy="${y}" r="${f1(1.215*k)}" ${paint('metal',{w:1.8})}/><circle cx="${x}" cy="${y}" r="${f1(1.215*k-4)}" fill="none" stroke="${A.MATERIAL.steel}" stroke-width="1.2" data-tint=""/>`;
  for(const[x,y]of[[52,78],[122,78],[52,178],[122,178]])s+=coin(x,y);
  const tx=184,ty=50,cw=12.7*k,ch=7.6*k;s+=`<rect x="${tx}" y="${ty}" width="${f1(cw)}" height="${f1(ch)}" rx="2" ${paint('card',{w:1.5})}/>`;
  for(let i=1;i<=3;i++)s+=`<path d="M${tx+1} ${f1(ty+i*ch/4)}H${f1(tx+cw-1)}" stroke="#c7d3e3" data-tint=""/>`;s+=`<path d="M${tx+60} ${ty+1}V${f1(ty+ch-1)}" stroke="${RED}" opacity=".5" data-tint=""/>`;
  b+=scene(s);
  const letter=(x,y,l)=>text(x,y+7,l,{anchor:'middle',bold:true,size:20,fill:'#3d4652'});
  b+=letter(52,78,'P')+letter(122,78,'p')+text(87,124,'parent 1’s coin',{anchor:'middle',size:12,fill:MUTED})+letter(52,178,'P')+letter(122,178,'p')+text(87,224,'parent 2’s coin',{anchor:'middle',size:12,fill:MUTED});
  b+=text(87,30,'heads P, tails p',{anchor:'middle',size:12,fill:MUTED});
  b+=text(tx+30,ty+30,'Toss',{anchor:'middle',bold:true})+text(tx+180,ty+30,'Tally (40 tosses)',{anchor:'middle',bold:true});
  const tally=(x,y,n)=>{let t='';for(let i=0;i<n;i++){const g=Math.floor(i/5),q=i%5;t+=q<4?`<path d="M${x+g*30+q*6} ${y-12}v16" stroke="${INK}" stroke-width="2"/>`:`<path d="M${x+g*30-2} ${y}l26 -12" stroke="${INK}" stroke-width="2"/>`;}return t;};
  const row=i=>ty+ch/4*i+ch/8+5;
  b+=text(tx+30,row(1),'PP',{anchor:'middle'})+tally(tx+76,row(1),9)+text(tx+30,row(2),'Pp',{anchor:'middle'})+tally(tx+76,row(2),21)+text(tx+30,row(3),'pp',{anchor:'middle'})+tally(tx+76,row(3),10);
  b+=text(tx+cw/2,ty+ch+22,'compare with ¼ : ½ : ¼, that is 10 : 20 : 10',{anchor:'middle',size:12,fill:MUTED});
  b+=scaleBar(tx,288,5*k,'5 cm');
  return['Coin tosses for a cross','To scale, with a 5 cm scale bar. Two quarters for each parent’s alleles, heads P and tails p, and a 3 by 5 inch card with a tally of 40 tosses: 9 PP, 21 Pp and 10 pp, to compare with the expected 10, 20 and 10.',b];},
 17:()=>{let b='',s='';
  // At 8 px per cm: a forearm about 6 cm wide with the hand palm up, two fingertips of the other hand, about 1.6 cm
  // wide, on the wrist below the thumb, and a stopwatch 5.5 cm across.
  const k=8,skin=paint('skin',{w:1.6}),crease=d=>`<path d="${d}" fill="none" stroke="${A.MATERIAL.skinLine}" stroke-width="1.3" stroke-linecap="round" data-tint=""/>`;
  // The forearm and hand, palm up, fingers to the right and the thumb along the top. The fingers are drawn first, so
  // the palm's edge marks where they join it.
  for(const[y,l,w]of[[187,30,12.5],[198,32,12.5],[209,30,12],[219,24,10.5]])s+=A.limb(`M196 ${y}C206 ${y-1} ${196+l*0.7} ${y} ${196+l} ${y+4}`,w);
  s+=`<path d="M-2 181C50 179 110 180 146 184C160 178 178 176 198 179C203 196 204 210 201 225C184 229 160 228 146 223C112 225 50 226 -2 228Z" ${skin}/>`;
  s+=crease('M141 189q3 15 0 28M147 188q3 15 0 29')+A.limb('M168 183C178 176 190 171 204 170',14.5)+A.nail(202,170,-6);
  // The other hand comes in from above: its index and middle fingertips rest on the wrist just below the thumb.
  s+=`<path d="M180 -4H220C220 30 217 62 210 90H174C179 60 181 30 180 -4Z" ${skin}/>`;
  s+=A.limb('M168 128C160 146 152 162 146 179',12.5)+A.limb('M186 132C178 150 170 165 162 180',12.5);
  s+=`<path d="M172 86C188 80 210 82 219 95C224 108 216 126 198 134C184 140 168 140 160 132C154 122 160 96 172 86Z" ${skin}/>`;
  s+=A.limb('M206 128C210 136 206 142 200 142',10)+A.limb('M214 118C220 126 218 134 212 136',9)+A.nail(147,176,-30)+A.nail(163,177,-30);
  // The stopwatch, 5.5 cm across: crown and button, a dial with a mark every 5 seconds, the first 15 s shaded.
  const sx=52,sy=70,R=2.75*k;
  s+=`<rect x="${sx-5}" y="${sy-R-9}" width="10" height="7" rx="2" ${paint('steel',{w:1.4})}/><rect x="${f1(sx+R*0.62)}" y="${f1(sy-R*0.95)}" width="7" height="5" rx="1.5" transform="rotate(45 ${f1(sx+R*0.62+3.5)} ${f1(sy-R*0.95+2.5)})" ${paint('steel',{w:1.2})}/>`;
  s+=`<circle cx="${sx}" cy="${sy}" r="${R+3}" ${paint('metal',{w:1.8})}/><circle cx="${sx}" cy="${sy}" r="${R-1}" ${paint('#ffffff',{w:1.2})}/>`;
  s+=`<path d="M${sx} ${sy}V${f1(sy-R+3)}A${R-4} ${R-4} 0 0 1 ${f1(sx+R-4)} ${sy}Z" fill="${PURPLE}" opacity=".18" data-tint=""/>`;
  for(let i=0;i<12;i++){const a=i/12*Math.PI*2,r1=R-2,r2=i%3?R-5:R-7;s+=`<path d="M${f1(sx+r1*Math.sin(a))} ${f1(sy-r1*Math.cos(a))}L${f1(sx+r2*Math.sin(a))} ${f1(sy-r2*Math.cos(a))}" stroke="${A.INK}" stroke-width="${i%3?1:1.6}"/>`;}
  s+=`<path d="M${sx} ${sy}L${f1(sx+(R-6))} ${sy}" stroke="${A.INK}" stroke-width="2" stroke-linecap="round"/><circle cx="${sx}" cy="${sy}" r="2.2" fill="${A.INK}"/>`;
  b+=scene(s);
  // Where the beat is felt.
  for(const r of[10,16])b+=`<path d="M${f1(154-r)} 194A${r} ${r} 0 0 0 ${f1(154+r)} 194" fill="none" stroke="${PURPLE}" stroke-width="1.7" opacity="${r<12?1:0.6}"/>`;
  b+=text(110,252,'two fingers on the wrist,',{anchor:'middle',size:12,fill:MUTED})+text(110,268,'below the thumb',{anchor:'middle',size:12,fill:MUTED});
  // Under the stopwatch, not beside it: on a phone the words grow to 12 px and would reach the arm coming from above.
  b+=text(18,122,'count beats',{size:12,fill:MUTED})+text(18,138,'for 15 s, × 4',{size:12,fill:MUTED});
  b+=scaleBar(20,292,5*k,'5 cm');
  // A typical record: resting about 72 beats a minute, about 128 just after a minute of exercise, back near rest
  // within about 5 minutes.
  const gx=268,gw=222,gy=226,gh=170,X=m=>gx+m/8*gw,Y=bpm=>gy-(bpm-60)/80*gh,data=[[0,72],[1,72],[2,128],[3,104],[4,90],[5,82],[6,76],[7,73],[8,72]];
  b+=`<path d="M${gx} ${gy}H${gx+gw}M${gx} ${gy}V${gy-gh}" stroke="${LINE}"/>`;
  for(const v of[60,80,100,120,140])b+=`<path d="M${gx-4} ${f1(Y(v))}h4" stroke="${LINE}"/>`+text(gx-7,Y(v)+4,String(v),{anchor:'end',size:11,fill:MUTED});
  for(const m of[0,2,4,6,8])b+=`<path d="M${f1(X(m))} ${gy}v4" stroke="${LINE}"/>`+text(X(m),gy+16,String(m),{anchor:'middle',size:11,fill:MUTED,hang:true});
  // The minute of exercise is shaded, and named just right of it, above the line coming down from the peak: over the
  // shading, grown to 12 px on a 320 px phone, the name came near "beats per minute" and was pushed down onto the line.
  b+=`<rect x="${f1(X(1))}" y="${gy-gh}" width="${f1(X(2)-X(1))}" height="${gh}" fill="${PURPLE}" opacity=".08"/>`+text(X(2)+6,gy-gh+22,'exercise',{size:11,fill:PURPLE});
  b+=`<path d="${data.map(([m,v],i)=>(i?'L':'M')+f1(X(m))+' '+f1(Y(v))).join('')}" fill="none" stroke="${PURPLE}" stroke-width="3"/><path d="M${gx} ${f1(Y(72))}H${gx+gw}" stroke="${TEAL}" stroke-dasharray="5 4"/>`;
  b+=text(gx+gw,Y(72)+16,'resting, about 72',{anchor:'end',size:11,fill:TEAL})+text(gx+4,gy-gh-8,'beats per minute',{size:11,fill:MUTED})+text(gx+gw,gy+30,'minutes',{anchor:'end',size:11,fill:MUTED});
  return['Pulse after exercise','To scale, with a 5 cm scale bar. A forearm with the hand palm up, the index and middle fingers of the other hand on the wrist just below the thumb, and a stopwatch, to count beats for 15 seconds and multiply by 4. Beside them, a typical record: about 72 beats a minute at rest, about 128 just after a minute of exercise, and back near 72 within about 5 minutes.',b];},
 19:()=>{let b='',s='';
  // At 5 px per cm: a ring stand on a 20 cm plate with a clamp holding a 355 mL soda can (12.2 cm tall, 6.6 cm wide)
  // with 100 g of water, 2.9 cm deep, just above a tea-light candle (3.8 cm wide, 1.6 cm tall) with a flame about
  // 2.5 cm tall; a 30 cm thermometer; and a scale with an 18 cm body. Readings are examples: 0.6 g of wax burned warms
  // the water 20 °C.
  const k=5,base=262,h=cm=>base-cm*k,cx=80;
  // A tea light: a ribbed tin cup with the wax in it and a wick, lit or not.
  const tealight=(x,y,lit)=>{let g=`<path d="M${f1(x-1.9*k)} ${f1(y-1.6*k)}h${f1(3.8*k)}l-${f1(0.15*k)} ${f1(1.6*k)}h-${f1(3.5*k)}z" ${paint('tin',{w:1.3})}/>`;
   for(let i=1;i<6;i++)g+=`<path d="M${f1(x-1.9*k+i*0.63*k)} ${f1(y-1.45*k)}v${f1(1.3*k)}" stroke="${A.INK}" stroke-width=".7" opacity=".7" data-tint=""/>`;
   g+=`<rect x="${f1(x-1.75*k)}" y="${f1(y-1.75*k)}" width="${f1(3.5*k)}" height="${f1(0.45*k)}" rx="1.5" ${paint('wax',{w:1})}/><path d="M${x} ${f1(y-1.75*k)}v-${f1(0.5*k)}" stroke="${A.INK}" stroke-width="1.4" stroke-linecap="round"/>`;
   return g+(lit?A.flame(x,y-2.2*k,2.6*k):'');};
  // The ring stand: a heavy plate, a rod, and a clamp holding the can.
  s+=`<rect x="20" y="${f1(h(1.2))}" width="${20*k}" height="${1.2*k}" rx="3" ${paint('dark',{w:1.4})}/><rect x="25.5" y="${f1(h(40))}" width="${f1(1*k)}" height="${f1(38.8*k)}" rx="2" ${paint('steel',{w:1.3})}/>`;
  s+=`<rect x="22" y="${f1(h(16.9))}" width="${f1(2.2*k)}" height="${f1(1.8*k)}" rx="2" ${paint('dark',{w:1.2})}/><circle cx="20" cy="${f1(h(16))}" r="3.2" ${paint('dark',{w:1})}/><rect x="33" y="${f1(h(16.3))}" width="${f1(cx-3.3*k-33)}" height="${f1(0.6*k)}" ${paint('steel',{w:1.1})}/>`;
  // The can: rims at top and bottom, a plain label, the water seen through a cut-away at the bottom.
  const L=cx-3.3*k,R=cx+3.3*k,top=h(18.2),bot=h(6);
  s+=`<path d="M${f1(L+0.4*k)} ${f1(top)}H${f1(R-0.4*k)}L${f1(R)} ${f1(top+0.9*k)}V${f1(bot-0.6*k)}L${f1(R-0.7*k)} ${f1(bot)}H${f1(L+0.7*k)}L${f1(L)} ${f1(bot-0.6*k)}V${f1(top+0.9*k)}Z" ${paint('metal')}/>`;
  s+=`<rect x="${f1(L+0.05*k)}" y="${f1(h(15.5))}" width="${f1(6.5*k)}" height="${f1(3.4*k)}" ${paint('label',{w:1})}/><path d="M${f1(L+0.4*k)} ${f1(top+0.9*k)}H${f1(R-0.4*k)}" stroke="${A.INK}" stroke-width="1"/>`;
  const wTop=h(6.4+2.9);s+=`<rect x="${f1(L+0.6*k)}" y="${f1(wTop)}" width="${f1(5.4*k)}" height="${f1(2.9*k)}" fill="${A.MATERIAL.water}" stroke="${A.INK}" stroke-width="1" stroke-dasharray="3 2"/><path d="M${f1(L+0.6*k)} ${f1(wTop)}h${f1(5.4*k)}" stroke="${A.MATERIAL.waterTop}" stroke-width="1.6" data-tint=""/>`;
  s+=A.thermometer(cx+6.9,h(6.6),30,0,k,14.5)+tealight(cx,h(1.2),true);
  // The scale with the same candle on it, put out and cooled. Its display holds the reading (data-gl-within).
  const sx=240;s+=`<rect x="${sx-9*k}" y="${f1(h(3.2))}" width="${18*k}" height="${f1(3.2*k)}" rx="5" ${paint('plastic',{w:1.8})}/><rect x="${sx-8*k}" y="${f1(h(3.75))}" width="${16*k}" height="${f1(0.6*k)}" rx="2" ${paint('steel',{w:1.2})}/>`;
  s+=A.display(sx-6*k,h(2.75),12*k,2.35*k)+tealight(sx,h(3.75),false);
  b+=scene(s)+text(sx,h(1.575),'14.0 g',{anchor:'middle',mid:true,bold:true,size:11,fill:A.MATERIAL.lcdText});
  b+=text(cx+16,h(32),'thermometer',{size:11,fill:MUTED})+text(cx+22,h(15),'can',{size:11,fill:MUTED})+text(cx+22,h(7.6),'100 g water',{size:11,fill:MUTED})+text(cx+22,h(2),'tea light',{size:11,fill:MUTED});
  b+=text(sx,278,'on a 0.1 g scale',{anchor:'middle',size:11,fill:MUTED});
  // The steps are 40 units apart, so that on a 320 px phone their numbered discs have room to grow to a readable size
  // (28 apart, the discs met and their numbers stayed at 7 px); the working under them is 16 units a line, clear of the
  // scale bar's label.
  b+=step(1,282,52,'Weigh the candle: 14.6 g')+step(2,282,92,'Heat 100 g of water')+step(3,282,132,'Water: 20 °C → 40 °C')+step(4,282,172,'Cool, weigh again: 14.0 g');
  b+=text(282,200,'100 g × 4.18 × 20 °C = 8.4 kJ',{size:11})+text(282,216,'0.6 g of wax: 14 kJ per gram',{size:11})+text(282,232,'The lab: 44.4 kJ/g for octane.',{size:11,fill:MUTED})+text(282,248,'Most of the heat missed the can.',{size:11,fill:MUTED});
  b+=scaleBar(282,288,10*k,'10 cm');
  return['Energy from burning fuel','To scale, with a 10 cm scale bar. With an adult, a lit tea-light candle under a soda can holding 100 g of water, clamped to a ring stand, with a thermometer in the water; and the cooled candle on a 0.1 g scale. Example readings: the candle goes from 14.6 g to 14.0 g while the water warms from 20 °C to 40 °C, so 8.4 kJ reached the water from 0.6 g of wax, 14 kJ per gram: about a third of the 44.4 kJ per gram that octane, a similar fuel, releases in the lab.',b];},
 20:()=>{let b='',s='';
  // At 6 px per cm: 12 oz foam cups, 10.5 cm deep, 8.4 cm across the top and 5.4 cm across the bottom inside (about
  // 400 mL to the brim); the water levels are computed from that shape. 30 cm thermometers, whose red column rises
  // 0.225 cm per °C from a −10 °C mark 1 cm above the bulb. Readings are examples.
  const k=6,base=250,H=10.5,R=4.2,r0=2.7,rad=y=>r0+(R-r0)*y/H,vol=y=>Math.PI*y/3*(r0*r0+r0*rad(y)+rad(y)**2);
  const level=mL=>{let lo=0,hi=H;for(let i=0;i<60;i++){const m=(lo+hi)/2;if(vol(m)<mL)lo=m;else hi=m;}return lo;};
  const cup=(x,mL,reading,color,lid)=>{const y=level(mL),col=1+(parseFloat(reading)+10)*0.225;let g='';
   if(lid)g+=`<path d="M${f1(x-r0*k-5)} ${base+3}L${f1(x-R*k-5)} ${f1(base-H*k)}H${f1(x+R*k+5)}L${f1(x+r0*k+5)} ${base+3}Z" ${paint('foam')}/>`;
   g+=`<path d="M${f1(x-r0*k)} ${base}L${f1(x-R*k)} ${f1(base-H*k)}H${f1(x+R*k)}L${f1(x+r0*k)} ${base}z" ${paint('foam')}/>`;
   g+=`<path d="M${f1(x-r0*k+1)} ${base-1}L${f1(x-rad(y)*k+1)} ${f1(base-y*k)}H${f1(x+rad(y)*k-1)}L${f1(x+r0*k-1)} ${base-1}z" ${tint(color)}/><path d="M${f1(x-rad(y)*k+1)} ${f1(base-y*k)}H${f1(x+rad(y)*k-1)}" stroke="${A.MATERIAL.waterTop}" stroke-width="1.5" data-tint=""/>`;
   if(lid)g+=`<rect x="${f1(x-R*k-8)}" y="${f1(base-H*k-4)}" width="${f1(2*R*k+16)}" height="5" rx="2.5" ${paint('plastic',{w:1.4})}/>`;
   g+=A.thermometer(x+6.5,base-0.5*k-4,30,0,k,col);
   return g;};
  s+=cup(70,100,'50 °C',A.MATERIAL.hotWater)+cup(190,100,'10 °C',A.MATERIAL.water)+cup(400,200,'29 °C','#e3d9ef',true);
  b+=scene(s);
  for(const[x,t]of[[70,'50 °C'],[190,'10 °C'],[400,'29 °C']])b+=text(x+6.5,f1(base-31*k-6),t,{anchor:'middle',bold:true,size:12});
  b+=arrow(250,150,320,150)+text(285,138,'pour both in',{anchor:'middle',size:11,fill:PURPLE});
  b+=text(70,270,'100 g at 50 °C',{anchor:'middle',size:12})+text(190,270,'100 g at 10 °C',{anchor:'middle',size:12})+text(400,270,'measured: 29 °C',{anchor:'middle',size:12});
  b+=text(400,286,'predicted: 30 °C',{anchor:'middle',size:12,fill:TEAL})+text(440,176,'two cups',{size:11,fill:MUTED})+text(440,190,'and a lid',{size:11,fill:MUTED});
  // The scale bar sits in the empty space above the arrow: under the cups, the names of the water grown on a phone
  // left its label no room to reach the smallest size.
  b+=scaleBar(250,40,10*k,'10 cm');
  return['Mixing hot and cold water','To scale, with a 10 cm scale bar. Foam cups holding 100 g of hot tap water at 50 °C and 100 g of cold water at 10 °C, each with a thermometer, poured together into a third cup nested in a fourth, with a lid. The formula predicts 30 °C; an example measurement is 29 °C, a little lower because some heat goes into the cup and the room.',b];},
 21:()=>{let b='',s='';
  // Three views, each to its own scale. A glass dish 10 cm across at 1.4 px per mm, with crystals 1–3 mm across. The
  // crystals at 20 px per mm. The ions at 100 px per nm, from ionic radii (Na⁺ 0.102 nm, Cl⁻ 0.181 nm) and the
  // sodium–chloride spacing in halite (0.282 nm), so neighboring ions touch along each row.
  const rnd=seeded(21);
  s+=`<circle cx="92" cy="150" r="70" ${paint('glass')}/><circle cx="92" cy="150" r="64" fill="none" stroke="${A.MATERIAL.glassEdge}" stroke-width="1.2"/>`;
  for(let i=0;i<46;i++){const a=rnd()*2*Math.PI,d=40+rnd()*22,z=1.4*(1+rnd()*2);s+=`<rect x="${f1(92+d*Math.cos(a)-z/2)}" y="${f1(150+d*Math.sin(a)-z/2)}" width="${f1(z)}" height="${f1(z)}" fill="#ffffff" stroke="${MUTED}" stroke-width="1"/>`;}
  s+=`<path d="M46 118A56 56 0 0 1 82 96" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" opacity=".9" data-tint=""/>`;
  // The box on the dish is the middle view's area at the dish's scale: 164 by 134 px at 20 px per mm is 8.2 by 6.7 mm.
  s+=`<rect x="136" y="166" width="11.5" height="9.4" fill="none" stroke="${PURPLE}" stroke-width="1.5"/><path d="M147.5 166L196 88M147.5 175.4L196 222" stroke="${PURPLE}" stroke-dasharray="3 3"/>`;
  s+=`<rect x="196" y="88" width="164" height="134" rx="3" ${paint('#f7f9fb',{w:1.4})}/>`;
  const cube=(x,y,mm)=>{const z=mm*20;let c=`<rect x="${x}" y="${y}" width="${z}" height="${z}" ${paint('#ffffff',{w:1.5})}/>`;for(let j=1;j<4;j++){const m=z*j/8;c+=`<rect x="${f1(x+m)}" y="${f1(y+m)}" width="${f1(z-2*m)}" height="${f1(z-2*m)}" fill="none" stroke="#b8c2d1" data-tint=""/>`;}return c;};
  s+=cube(206,98,2.8)+cube(272,104,1.2)+cube(300,140,2)+cube(222,168,1.4)+cube(262,184,0.9);
  // The ions are far too small to mark on the middle view: they are enlarged five million times more.
  s+=`<circle cx="340" cy="160" r="2" fill="${PURPLE}"/><path d="M340 160L380 88M340 160L380 222" stroke="${PURPLE}" stroke-dasharray="3 3"/>`;
  s+=`<rect x="380" y="88" width="132" height="134" rx="3" ${paint('#f7f9fb',{w:1.4})}/>`;
  const sp=28.2;for(let i=0;i<4;i++)for(let j=0;j<4;j++){const na=(i+j)%2===0,x=403+i*sp,y=113+j*sp;s+=`<circle cx="${f1(x)}" cy="${f1(y)}" r="${na?10.2:18.1}" fill="${na?PURPLE:TEAL}" fill-opacity="${na?1:.75}" stroke="${A.INK}" stroke-width="1"/>`;}
  b+=scene(s);
  // The labels and scale bars come after the drawing, so a label grown on a phone lies over its lines.
  b+=text(92,64,'dish, 10 cm across',{anchor:'middle',size:11,fill:MUTED})+scaleBar(57,250,70,'5 cm');
  b+=text(278,80,'crystals: cubes 1–3 mm',{anchor:'middle',size:11,fill:MUTED})+scaleBar(250,250,20,'1 mm');
  b+=text(446,80,'ions 0.28 nm apart',{anchor:'middle',size:11,fill:MUTED})+scaleBar(421,250,50,'0.5 nm');
  // The key sits far enough under the scale bar that the bar's label keeps clear of it on a phone, and so stays under
  // the ions rather than being pushed up into their frame. Its two entries are far enough apart that "Na⁺", grown on a
  // phone in a wide font, stays clear of the chloride's circle.
  b+=`<circle cx="388" cy="270" r="6" fill="${PURPLE}" stroke="${A.INK}" stroke-width="1"/>`+text(398,274,'Na⁺',{size:11})+`<circle cx="458" cy="270" r="8" fill="${TEAL}" fill-opacity=".75" stroke="${A.INK}" stroke-width="1"/>`+text(470,274,'Cl⁻',{size:11});
  b+=text(196,292,'A 1 mm edge: about 3.5 million ions in a row',{size:11});
  return['Salt crystals from evaporation','To scale at three magnifications, each with its own scale bar. Left: a glass dish 10 cm across after the salt water has evaporated, with crystals 1–3 mm across. Middle: the crystals enlarged, square with stepped faces. Right: sodium ions (radius 0.102 nm) and chloride ions (0.181 nm) in one layer of halite, 0.282 nm apart, so that a 1 mm edge holds about 3.5 million ions in a row. The cubic stacking of the ions makes the cubic crystals.',b];},
 22:()=>{let b='',s='';
  // At 7 px per cm: drinking glasses 14 cm tall and 7.5 cm wide filled to 11 cm, glow sticks 15 cm long and 1.5 cm
  // thick, and ice cubes about 2.5 cm across.
  const k=7,base=246,glass=x=>`M${x-3.75*k} ${base-14*k}V${base-0.4*k}Q${x-3.75*k} ${base} ${x-3.35*k} ${base}H${x+3.35*k}Q${x+3.75*k} ${base} ${x+3.75*k} ${base-0.4*k}V${base-14*k}`;
  const water=(x,fill)=>`<rect x="${x-3.75*k+2}" y="${base-11*k}" width="${7.5*k-4}" height="${11*k-2}" rx="2" ${tint(fill)}/><path d="M${x-3.75*k+2} ${base-11*k}h${7.5*k-4}" stroke="${A.MATERIAL.waterTop}" stroke-width="1.5" data-tint=""/>`;
  // Each stick rests on the bottom and leans 12° against the glass; the warm one glows.
  const stick=(x,bright)=>`<g transform="rotate(12 ${x} ${base-2})">${bright?`<rect x="${x-2.5*k}" y="${base-2-16*k}" width="${5*k}" height="${16*k}" rx="18" fill="#b8f0a8" opacity=".55" data-tint=""/>`:''}<rect x="${x-0.75*k}" y="${base-2-15*k}" width="${1.5*k}" height="${15*k}" rx="5" ${paint(bright?'#5ccf45':'#cdebc4',{w:1.4})}/></g>`;
  s+=A.glassBack(glass(140)+'Z')+water(140,A.MATERIAL.hotWater)+stick(140,true)+A.glassFront(glass(140),`M${140+2.7*k} ${base-12.5*k}V${base-2*k}`);
  s+=A.glassBack(glass(380)+'Z')+water(380,A.MATERIAL.water)+stick(380,false);
  for(const[dx,dy]of[[-15,0],[9,4],[-4,22]])s+=`<rect x="${380+dx-1.25*k}" y="${base-11*k+dy}" width="${2.5*k}" height="${2.5*k}" rx="3" ${tint('ice',`fill-opacity=".85" stroke="${A.MATERIAL.iceEdge}"`)}/>`;
  s+=A.glassFront(glass(380),`M${380+2.7*k} ${base-12.5*k}V${base-2*k}`);
  b+=scene(s);
  b+=text(140,base-15*k-14,'hot tap water, about 50 °C',{anchor:'middle',size:12})+text(380,base-15*k-14,'ice water, about 0 °C',{anchor:'middle',size:12});
  b+=text(140,268,'brighter, but fades sooner',{anchor:'middle',size:12,fill:TEAL})+text(380,268,'dimmer, but lasts longer',{anchor:'middle',size:12,fill:TEAL});
  b+=text(260,96,'same kind of glow stick: soaked 5 minutes, then activated together',{anchor:'middle',size:11,fill:MUTED});
  b+=scaleBar(242,292,5*k,'5 cm');
  return['Glow sticks in hot and cold water','To scale, with a 5 cm scale bar. Two drinking glasses, one of hot tap water at about 50 °C and one of ice water at about 0 °C, each holding a 15 cm glow stick of the same kind, soaked for 5 minutes and then activated at the same time. The warm one glows brighter but fades sooner; the cold one glows dimmer but lasts longer, because its reaction runs more slowly.',b];},
 23:()=>{let b='',s='';
  // At 4 px per cm: a desk lamp whose bulb is 30 cm above the desk, between two letter-size sheets (21.6 cm wide)
  // laid 2 cm apart, each over the bulb of a 30 cm thermometer (seen end on), so the bulb is the same distance from
  // both. The graph shows example readings every minute for 10 minutes.
  const k=4,desk=210,bx=176;
  s+=`<rect x="8" y="${desk}" width="254" height="7" rx="2" ${paint('wood',{w:1.4})}/>`;
  s+=A.band(`M40 ${desk-2*k}V${desk-45*k}L${bx} ${desk-38*k}`,4,'steel')+`<rect x="10" y="${desk-2*k}" width="${15*k}" height="${2*k}" rx="3" ${paint('steel',{w:1.6})}/>`;
  s+=`<circle cx="${bx}" cy="${desk-30*k}" r="${2*k}" ${paint('bulb',{w:1.4})}/><path d="M${bx-5*k} ${desk-32*k}L${bx-2*k} ${desk-38*k}h${4*k}L${bx+5*k} ${desk-32*k}z" ${paint('dark',{w:1.4})}/>`;
  // The rays from the bulb come before the sheets' labels, so a label grown on a phone lies over them.
  s+=`<path d="M${bx} ${desk-28*k}L${bx-11.8*k} ${desk-7}M${bx} ${desk-28*k}L${bx+11.8*k} ${desk-7}" stroke="#a87410" stroke-dasharray="4 4"/>`;
  const sheet=(x0,fill)=>`<circle cx="${f1(x0+10.8*k)}" cy="${desk-2.5}" r="2.5" ${paint('red',{w:1})}/><rect x="${x0}" y="${desk-7}" width="${21.6*k}" height="3" ${paint(fill,{w:1})}/>`;
  s+=sheet(bx-1*k-21.6*k,A.INK)+sheet(bx+1*k,'#ffffff');
  b+=scene(s);
  b+=text(bx-11.8*k,desk+20,'black paper',{anchor:'middle',size:11,fill:MUTED})+text(bx+11.8*k,desk+20,'white paper',{anchor:'middle',size:11,fill:MUTED});
  b+=text(132,desk+38,'same distance from the bulb',{anchor:'middle',size:11,fill:MUTED})+scaleBar(20,288,10*k,'10 cm');
  // Example readings: from 22 °C, black paper rising toward 31 °C and white toward 25 °C.
  const gx=320,gw=180,gy=200,gh=150,X=m=>gx+m/10*gw,Y=t=>gy-(t-20)/12*gh,curve=rise=>Array.from({length:11},(_,m)=>[m,22+rise*(1-Math.exp(-m/4))]);
  b+=`<path d="M${gx} ${gy}H${gx+gw}M${gx} ${gy}V${gy-gh}" stroke="${LINE}"/>`;
  for(const t of[20,24,28,32])b+=`<path d="M${gx-4} ${f1(Y(t))}h4" stroke="${LINE}"/>`+text(gx-7,Y(t)+4,String(t),{anchor:'end',size:11,fill:MUTED});
  for(const m of[0,5,10])b+=`<path d="M${f1(X(m))} ${gy}v4" stroke="${LINE}"/>`+text(X(m),gy+16,String(m),{anchor:'middle',size:11,fill:MUTED,hang:true});
  for(const[rise,color,label]of[[9.8,INK,'black'],[3.3,TEAL,'white']]){const d=curve(rise);b+=`<path d="${d.map(([m,t],i)=>(i?'L':'M')+f1(X(m))+' '+f1(Y(t))).join('')}" fill="none" stroke="${color}" stroke-width="2.5"/>`+d.map(([m,t])=>`<circle cx="${f1(X(m))}" cy="${f1(Y(t))}" r="2.5" fill="${color}"/>`).join('')+text(gx+gw-2,Y(d[10][1])-8,label,{anchor:'end',size:11,fill:color});}
  b+=text(gx,gy-gh-10,'°C, example readings',{size:11,fill:MUTED})+text(gx+gw,gy+32,'minutes',{anchor:'end',size:11,fill:MUTED});
  return['Dark and bright surfaces under a lamp','To scale, with a 10 cm scale bar. A desk lamp with its bulb 30 cm above the desk, between a sheet of black paper and a sheet of white paper, each laid over the bulb of a thermometer, so the bulb is the same distance from both. Example readings every minute for 10 minutes: the thermometer under black paper rises from 22 °C to about 31 °C, the one under white paper to about 25 °C. A bulb that runs hot shows the difference best; an LED bulb warms both less.',b];},
 24:()=>{let b='',s='';
  // At 8 px per cm: clear 9 oz plastic cups 9.5 cm tall, 7.5 cm across the top and 5 cm across the bottom, filled to
  // 6 cm, and a drinking straw 19.7 cm long and 0.6 cm wide. The color key is a guide, not to scale.
  const k=8,base=250,t=base-9.5*k,w=y=>2.5+(3.75-2.5)*y/9.5;
  const cupPath=x=>`M${f1(x-3.75*k)} ${f1(t)}L${f1(x-2.5*k)} ${base}H${f1(x+2.5*k)}L${f1(x+3.75*k)} ${f1(t)}`;
  const juice=(x,fill)=>`<path d="M${f1(x-2.5*k+2)} ${base-1}L${f1(x-w(6)*k+2)} ${base-6*k}H${f1(x+w(6)*k-2)}L${f1(x+2.5*k-2)} ${base-1}z" ${tint(fill)}/>`;
  s+=A.glassBack(cupPath(100)+'Z')+juice(100,'#6a55b5')+A.glassFront(cupPath(100),`M${f1(100+3.2*k)} ${f1(t+1*k)}L${f1(100+2.4*k)} ${base-1*k}`);
  s+=A.glassBack(cupPath(270)+'Z')+juice(270,'#a8479a');
  s+=`<g transform="rotate(10 270 ${base-4})"><rect x="${270-0.3*k}" y="${f1(base-4-19.7*k)}" width="${0.6*k}" height="${19.7*k}" rx="1" ${paint('#ffffff',{w:1.5})}/></g>`;
  for(const[dx,dy,r]of[[-8,-14,3],[6,-24,2.5],[-2,-34,3.5],[10,-40,2]])s+=`<circle cx="${270+dx}" cy="${base+dy}" r="${r}" ${tint('#ffffff','fill-opacity=".75"')}/>`;
  s+=A.glassFront(cupPath(270),`M${f1(270+3.2*k)} ${f1(t+1*k)}L${f1(270+2.4*k)} ${base-1*k}`);
  b+=scene(s);
  b+=text(100,272,'left alone',{anchor:'middle',size:12})+text(270,272,'after a minute of breath',{anchor:'middle',size:12});
  b+=text(100,150,'cabbage juice',{anchor:'middle',size:11,fill:MUTED})+text(100,164,'in water',{anchor:'middle',size:11,fill:MUTED});
  b+=text(185,40,'breath: about 4% CO₂, 100 times the air',{anchor:'middle',size:11,fill:MUTED});
  const key=[[2,'#d23b3b'],[4,'#de5f9b'],[6,'#a8479a'],[7,'#7a4fb0'],[8,'#6a55b5'],[10,'#2f8f86'],[12,'#a9b832']];
  key.forEach(([p,c],i)=>{b+=`<rect x="430" y="${60+i*26}" width="26" height="26" fill="${c}" stroke="#ffffff" stroke-width="1"/>`+text(464,77+i*26,'pH '+p,{size:11});});
  b+=`<rect x="430" y="60" width="26" height="${key.length*26}" fill="none" stroke="${A.INK}" stroke-width="1.2"/>`;
  b+=text(443,48,'color key',{anchor:'middle',size:11,fill:MUTED})+text(443,256,'acid at top',{anchor:'middle',size:11,fill:MUTED});
  b+=scaleBar(20,292,5*k,'5 cm');
  return['Breath in red cabbage juice','To scale, with a 5 cm scale bar; the color key is a guide. Two clear cups of red cabbage juice in water. The one left alone stays blue-purple; after a minute of gentle breathing through a straw, the other turns a redder purple, because breath is about 4% carbon dioxide, about 100 times as much as the air, and carbon dioxide makes the water more acidic. Seawater changes much less for the same carbon dioxide because carbonate and borate in it take up hydrogen ions.',b];},
};
function figure(lesson){
 const draw=DRAWINGS[lesson];if(!draw)return'';
 const[title,description,body,options]=draw();
 return`<div class="investigation-figure">${M.graphic(title,description,body,options)}</div>`;
}
const api={figure,heatingCurve,moonSky,HEAT,SKY,LESSONS:Object.keys(DRAWINGS).map(Number)};
if(typeof module==='object'&&module.exports)module.exports=api;else root.QuidenceScienceInvestigations=api;
})(typeof window==='undefined'?globalThis:window);

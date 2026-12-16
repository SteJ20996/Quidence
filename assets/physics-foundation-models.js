(function(root){
'use strict';
const M=typeof module==='object'&&module.exports?require('./course-models.js'):root.QuidenceCourseModels;
const Old=typeof module==='object'&&module.exports?require('./physics-models.js'):root.QuidencePhysicsModels;
const superscript=s=>String(s).replace(/[0-9+-]/g,c=>'⁰¹²³⁴⁵⁶⁷⁸⁹'['0123456789'.indexOf(c)]||({'+':'⁺','-':'⁻'}[c]));
// A number shown to the reader: three significant figures, a power of ten when very large or small, and a true minus
// sign (U+2212), as the course text writes one; JavaScript writes a hyphen-minus. Nothing in this file draws geometry
// with fmt (the drawings use r1), so the readouts, tables and labels all take it (review/minus-signs-20261216.md).
const fmt=n=>{if(n===0)return'0';let s=n.toPrecision(3);if(Math.abs(Number(s))>=1e3||Math.abs(n)<1e-3){const [a,b]=n.toExponential(2).split('e');s=a+' × 10'+superscript(Number(b));}return s.replace('-','−');};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const r1=n=>Number(n.toFixed(1));
const A=M.art,INK=A.INK;
const text=(x,y,s,color=INK,anchor='middle')=>`<text x="${r1(x)}" y="${r1(y)}" text-anchor="${anchor}" font-size="14" fill="${color}">${esc(s)}</text>`;
const line=(x,y,u,v,color='#6542c0')=>`<path d="M${r1(x)} ${r1(y)}L${r1(u)} ${r1(v)}" fill="none" stroke="${color}" stroke-width="3"/>`;
// An open arrowhead at (u, v) pointing along (a, b), a unit vector, 10 units long, or k times that.
const head=(u,v,a,b,color,k=1)=>`<path d="M${r1(u-10*k*a+5*k*b)} ${r1(v-10*k*b-5*k*a)}L${r1(u)} ${r1(v)}L${r1(u-10*k*a-5*k*b)} ${r1(v-10*k*b+5*k*a)}" fill="none" stroke="${color}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`;
// An arrow drawn to scale: a short one (a 1 N force) gets a smaller head, so that some of its shaft still shows.
function arrow(x,y,u,v,color='#6542c0'){const d=Math.hypot(u-x,v-y);if(!d)return'';return line(x,y,u,v,color)+head(u,v,(u-x)/d,(v-y)/d,color,Math.min(1,d/22));}
const box=(x,y,w,h,fill='#e6e0f5')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${fill}" stroke="#6542c0" stroke-width="2"/>`;
// A dimension line, as technical drawings mark a length: thin, with a short tick across each end.
const dim=(x,y,u,v)=>{const d=Math.hypot(u-x,v-y),a=(u-x)/d*6,b=(v-y)/d*6;return`<path d="M${r1(x)} ${r1(y)}L${r1(u)} ${r1(v)}M${r1(x+b)} ${r1(y-a)}L${r1(x-b)} ${r1(y+a)}M${r1(u+b)} ${r1(v-a)}L${r1(u-b)} ${r1(v+a)}" fill="none" stroke="#5d6b80" stroke-width="1.5"/>`;};
// A point charge: a small sphere, light red if positive, light blue if negative, grey if neutral, its sign in ink.
const charge=(x,y,r,q)=>{const k=r*0.5;return`<circle cx="${r1(x)}" cy="${r1(y)}" r="${r}" ${A.paint(q>0?'#f8d7d3':q<0?'#d8e6f6':'#eef0f3')}/>`+(q?`<path d="M${r1(x-k)} ${r1(y)}H${r1(x+k)}${q>0?`M${r1(x)} ${r1(y-k)}V${r1(y+k)}`:''}" stroke="${INK}" stroke-width="2" data-tint=""/>`:'');};
const signed=n=>String(n).replace('-','−');
function diagram(track,index,s,v){
 let b='',title='',description='',height=300;
 if(track==='physics-1'&&index===2){
  title='Before and after two carts latch';description='Side view. Positions are schematic, not a time simulation. East is right. Velocity arrows above the carts share a scale of 14 pixels per m/s; zero velocity has no arrow.';
  // Each cart is 110 units wide, so that its label fits on it at 12 px on a phone (the body holds it, data-gl-within).
  let before=A.ground(45,475,142);
  for(const [x,m,label]of [[140,s.massA,'A'],[375,s.massB,'B']])before+=A.cart(x,142,110,36,8,text(x,118,label+' · '+m+' kg'));
  b=text(260,25,'Before latching · east →')+A.scene(before);
  for(const [x,speed]of [[140,s.speedA],[375,s.speedB]])b+=arrow(x,78,x+14*speed,78)+text(x,58,signed(speed)+' m/s');
  // After: the two carts touch, joined by the latch between them.
  const after=A.ground(150,370,262)+A.cart(232,262,56,34,7,text(232,240,'A'))+A.cart(288,262,56,34,7,text(288,240,'B'))+`<rect x="253" y="230" width="14" height="10" rx="2" ${A.paint('steel',{w:1.5})}/>`;
  b+=text(260,170,'After latching')+A.scene(after)+arrow(260,200,260+14*v.velocity,200,'#087f76')+text(260,288,'Joined: '+(s.massA+s.massB)+' kg at '+fmt(v.velocity)+' m/s');
 }else if(track==='physics-1'&&index===3){
  title='Radius and perpendicular force about a fixed axis';description='Top view. The radius is drawn at 150 pixels per m and the force at 10 pixels per N, from the edge of the mass. A rightward radius and an upward force perpendicular to it give a counterclockwise torque, shown by the curved arrow.';
  // The rod, the mass and the axle are drawn; quantities are named by their symbols beside them and given in full
  // underneath, so that short labels stay clear of one another at every radius and force.
  const cx=150,cy=160,x=cx+150*s.radius,tip=cy-11-10*s.force,R=34,at=t=>[cx+R*Math.cos(t*Math.PI/180),cy-R*Math.sin(t*Math.PI/180)],[p,q]=[at(190),at(262)];
  b=text(260,25,'Counterclockwise torque is positive')+A.scene(A.band(`M${cx} ${cy}H${r1(x)}`,3,'metal')+`<circle cx="${cx}" cy="${cy}" r="7" ${A.paint('steel',{w:1.5})}/><circle cx="${cx}" cy="${cy}" r="2.2" fill="${INK}"/><circle cx="${r1(x)}" cy="${cy}" r="11" ${A.paint('steel')}/>`);
  // The turning sense: an arc round the axle, on the side away from the rod and the force.
  b+=`<path d="M${r1(p[0])} ${r1(p[1])}A${R} ${R} 0 0 0 ${r1(q[0])} ${r1(q[1])}" fill="none" stroke="#5d6b80" stroke-width="2.5"/>`+head(q[0],q[1],-Math.sin(262*Math.PI/180),-Math.cos(262*Math.PI/180),'#5d6b80');
  b+=arrow(x,cy-11,x,tip,'#087f76')+text(x+10,tip+12,'F','#087f76','start')+text(x+14,cy+26,'m',INK,'start')+text((cx+x)/2,cy+24,'r')+text(cx-14,cy-16,'Fixed axis',INK,'end');
  b+=text(260,240,'F = '+s.force+' N · r = '+s.radius+' m · m = '+s.mass+' kg')+text(260,266,'I = '+fmt(v.inertia)+' kg·m² · τ = '+fmt(v.torque)+' N·m');
 }else if(track==='physics-1'&&index===5){
  title='Pressure at depth and displaced liquid';description='Side view of an open tank. Depth is drawn at 65 pixels per m below the surface; the tank and the object are not to scale. The pressure probe and the fully submerged object are separate; object depth is not controlled. No weight or net force is specified.';
  const top=78,py=top+65*s.depth,tank='M90 60V236H430V60';
  b=A.scene(A.glassBack(tank)+`<rect x="90" y="${top}" width="340" height="${236-top}" ${A.tint('water')}/><path d="M90 ${top}H430" stroke="${A.MATERIAL.waterTop}" stroke-width="2" data-tint=""/>`+A.band(`M150 36V${r1(py)}`,3,'metal','butt')+`<circle cx="150" cy="${r1(py)}" r="7" ${A.paint('steel',{w:1.5})}/><rect x="318" y="160" width="66" height="44" rx="3" ${A.paint('steel')}/>`+A.glassFront(tank));
  // The depth is measured from the surface to the middle of the probe; for a shallow probe its label sits lower.
  // The density and the note under the tank are two lines, so that each fits the width at a phone's 12 px.
  b+=text(150,28,'Probe')+text(438,83,'surface',INK,'start')+dim(172,top,172,py)+text(180,Math.max((top+py)/2+5,top+27),'h = '+s.depth+' m',INK,'start');
  b+=arrow(351,160,351,114,'#087f76')+text(341,130,'Buoyant force',INK,'end')+text(351,224,s.volume+' L displaced')+text(260,262,'ρ = '+s.density+' kg/m³')+text(260,284,'Gauge pressure excludes air pressure');
 }else if(track==='physics-2'&&index===0){
  title='Heat transferred into a sample';description='Energy-flow schematic, not a temperature or geometry scale. Heat enters a sample with no phase change, work, or loss; all readouts describe this ideal model.';
  height=240;b=A.scene(`<rect x="235" y="60" width="175" height="100" rx="4" ${A.paint('metal')}/>`)+text(322,97,'Sample: '+s.mass+' kg')+text(322,129,'20°C → '+fmt(v.final)+'°C')+arrow(80,108,228,108,'#a84324')+text(145,58,'Heat in')+text(145,86,fmt(v.heat)+' J')+text(260,205,'c = '+s.capacity+' J/(kg·K) · ΔT = '+s.change+' K');
 }else if(track==='physics-2'&&index===1){
  title='Source field and force on a signed probe';description='Distance is drawn at 300 pixels per m. The field arrow is drawn at the probe’s position, just above it, and the force arrow starts at the probe; both show direction only, not magnitude. The source is held fixed externally; probe response does not move it.';
  // The force on a negative probe points back at the source, so its arrow is shortened to stop short of it.
  height=260;const x=90+300*s.distance,q=s.charge,edge=x+(q<0?-13:13),len=q<0?Math.min(55,edge-116):55;
  b=text(260,27,'Right is positive')+A.scene(charge(90,125,16,1)+charge(x,125,12,q))+arrow(x,87,x+55,87)+text(x+64,92,'E','#6542c0','start');
  b+=q===0?text(x+20,130,'F = 0',INK,'start'):arrow(edge,125,edge+Math.sign(q)*len,125,'#087f76')+text(edge+Math.sign(q)*len/2,113,'F','#087f76');
  b+=text(90,167,'Source: +2 μC')+text(x,189,'Probe: '+signed(q)+' μC')+dim(90,215,x,215)+text((90+x)/2,237,'r = '+s.distance+' m');
 }else if(track==='physics-2'&&index===2){
  title='Series or parallel circuit';description='Circuit symbols are schematic, not to scale: zigzag resistors and a cell whose longer plate is positive. Connected ideal wires and a constant-voltage source form a closed circuit. Parallel branches share both nodes, marked by dots.';
  const wire=d=>`<path d="${d}" fill="none" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>`,res=(x,y)=>wire(`M${x} ${y}h8l4.5 -9l9 18l9 -18l9 18l9 -18l9 18l4.5 -9h8`),node=(x,y)=>`<circle cx="${x}" cy="${y}" r="4" fill="${INK}"/>`;
  b=text(260,25,s.arrangement==='series'?'Series · same current in both resistors':'Parallel · same voltage across both branches')+wire('M80 105V138M80 150V215')+`<path d="M62 138H98" stroke="${INK}" stroke-width="2.5"/><path d="M70 150H90" stroke="${INK}" stroke-width="5"/>`+text(56,133,'+',INK,'end')+text(42,187,s.voltage+' V');
  if(s.arrangement==='series')b+=wire('M80 105H185')+res(185,105)+wire('M255 105H320')+res(320,105)+wire('M390 105H440V215H80')+text(220,78,'R₁ = '+s.r1+' Ω')+text(355,78,'R₂ = '+s.r2+' Ω')+text(260,264,'I₁ = I₂ = '+fmt(v.current)+' A');
  else b+=wire('M80 105H145M145 80V190M145 80H240')+res(240,80)+wire('M310 80H430V215H80')+wire('M145 190H240')+res(240,190)+wire('M310 190H430')+node(145,105)+node(430,190)+text(275,57,'R₁ = '+s.r1+' Ω')+text(275,166,'R₂ = '+s.r2+' Ω')+text(260,265,'I = I₁ + I₂ = '+fmt(v.current)+' A');
 }else if(track==='physics-2'&&index===3){
  title='Magnetic force and a separate flux loop';description='Two separate schematics, not to scale. Crosses indicate field into the screen. A positive charge moves right, with force upward. Loop flux is shown as magnitude; its field is perpendicular.';
  b=text(260,25,'Two distinct models · B = '+s.field+' T');
  // Crosses for a field into the screen, drawn as strokes: part of the drawing, not labels. The loop is drawn round the
  // middle row of crosses on its side, so its wire passes between crosses, not through them. Its area label sits
  // between the loop and the bottom row of crosses, with room for its 12 px size on a phone.
  for(const x of [85,145,205,310,370,430])for(const y of [85,155,225])b+=`<path d="M${x-6} ${y-6}L${x+6} ${y+6}M${x+6} ${y-6}L${x-6} ${y+6}" stroke="#8391a5" stroke-width="2"/>`;
  b=`<path d="M260 55V250" stroke="#c5cedb"/>`+b+A.scene(charge(115,190,10,1)+`<rect x="290" y="105" width="160" height="85" rx="6" fill="none" stroke="${INK}" stroke-width="3"/>`)+arrow(125,190,192,190)+arrow(115,180,115,115,'#087f76')+text(199,195,'v','#6542c0','start')+text(125,123,'F','#087f76','start')+text(370,215,'A = '+s.area+' m²')+text(140,277,'Positive charge: qvB')+text(380,277,'Separate loop: |Φ| = BA');
 }else if(track==='physics-2'&&index===6){
  title='Photon energy compared with a work-function barrier';description='Energy bars share a scale of 35 pixels per eV and start at zero. At threshold, emission is possible with zero maximum kinetic energy. This schematic does not show electron trajectories.';
  b=line(80,245,440,245,'#8391a5')+box(125,245-35*v.energy,70,35*v.energy)+box(320,245-35*s.work,70,35*s.work,'#d2ece8')+text(160,270,'Photon: '+fmt(v.energy)+' eV')+text(355,270,'Barrier: '+s.work+' eV')+(v.emits?`<text x="260" y="25" text-anchor="middle" font-size="14" fill="${INK}">Emission possible · K<tspan font-size="10" dy="4">max</tspan><tspan dy="-4"> = ${esc(fmt(v.kinetic))} eV</tspan></text>`:text(260,25,'Below threshold · no emission'));
 }
 return title?M.graphic(title,description,b,{height}):'';
}

function values(track,index,s){
 if(track==='physics-1'){
  if(index<2)return Old.values(index,s);
  if(index===2){const momentum=s.massA*s.speedA+s.massB*s.speedB,velocity=momentum/(s.massA+s.massB),initial=(s.massA*s.speedA**2+s.massB*s.speedB**2)/2,final=(s.massA+s.massB)*velocity**2/2,other=s.massA*s.massB/(2*(s.massA+s.massB))*(s.speedA-s.speedB)**2;return{momentum,velocity,initial,final,other};}
  if(index===3){const inertia=s.mass*s.radius**2,torque=s.force*s.radius;return{inertia,torque,alpha:torque/inertia,momentum:inertia*s.omega};}
  if(index===4)return{period:2*Math.PI*Math.sqrt(s.mass/s.stiffness),energy:s.stiffness*s.amplitude**2/2};
  if(index===5)return{pressure:s.density*10*s.depth,buoyancy:s.density*10*s.volume/1000};
 }
 if(track==='physics-2'){
  if(index===0)return{heat:s.mass*s.capacity*s.change,final:20+s.change};
  if(index===1){const field=9000000000*0.000002/s.distance**2;return{field,potential:9000000000*0.000002/s.distance,force:s.charge*0.000001*field};}
  if(index===2){const resistance=s.arrangement==='series'?s.r1+s.r2:1/(1/s.r1+1/s.r2),current=s.voltage/resistance;return{resistance,current,power:s.voltage*current,i1:s.arrangement==='series'?current:s.voltage/s.r1,i2:s.arrangement==='series'?current:s.voltage/s.r2};}
  if(index===3)return{force:s.charge*0.000001*s.speed*s.field,flux:s.field*s.area};
  if(index===4){const image=s.focal*s.object/(s.object-s.focal);return{image,magnification:-image/s.object,height:-image/s.object*2};}
  if(index===5)return Old.values(3,s);
  if(index===6){const energy=4.14e-15*s.frequency*1e14;return{energy,threshold:s.work/4.14e-15,emits:energy>=s.work,kinetic:Math.max(0,energy-s.work)};}
 }
 throw Error('Unknown physics foundation model');
}
function model(track,index,s){
 if(track==='physics-1'&&index<2||track==='physics-2'&&index===5){
  const oldIndex=track==='physics-1'?index:3,r=Old.model(oldIndex,s),v=Old.values(oldIndex,s);
  r.readout=oldIndex===0?'At 4 s: position '+fmt(v.end)+' m · Displacement '+fmt(v.displacement)+' m · Distance '+fmt(v.distance)+' m':oldIndex===1?'Net force '+fmt(v.net)+' N · Acceleration '+fmt(v.acceleration)+' m/s²':'Wavelength '+fmt(v.wavelength)+' m · Period '+fmt(v.period)+' s';
  return r;
 }
 const v=values(track,index,s);
 const table=(title,headers,rows,note,formula)=>{const displayed=rows.map(r=>r.map(x=>typeof x==='number'?fmt(x):x));return{graph:diagram(track,index,s,v)+M.table(title,headers,displayed,''),readout:displayed.map(r=>r.join(': ')).join(' · '),formula,note};};
 if(track==='physics-1'){
  if(index===2)return table('Two carts latch on a horizontal track',['Quantity','Value'],[['Total momentum (kg·m/s)',v.momentum],['Joined velocity (m/s)',v.velocity],['Initial kinetic energy (J)',v.initial],['Final kinetic energy (J)',v.final],['Transferred to other forms (J)',v.other]],'East is positive. External horizontal impulse is negligible; both carts latch. Kinetic energy can transfer to internal energy.','p = m₁v₁ + m₂v₂; vf = p/(m₁+m₂); K = mv²/2.');
  if(index===3)return table('A point mass rotates about a fixed center',['Quantity','Value'],[['Moment of inertia (kg·m²)',v.inertia],['Perpendicular torque (N·m)',v.torque],['Angular acceleration (rad/s²)',v.alpha],['Angular momentum (kg·m²/s)',v.momentum]],'Ideal point mass and massless support; applied force is perpendicular to the radius. Counterclockwise values are positive.','I = mr²; τ = rF; α = τ/I; L = Iω. A torque requires an axis and a lever arm.');
  if(index===4)return{graph:M.cartesian('Position of an ideal horizontal spring oscillator',[{label:'x(t) = A cos(2πt/T)',fn:t=>s.amplitude*Math.cos(2*Math.PI*t/v.period)}],{xmin:0,xmax:8,ymin:-0.6,ymax:0.6,xlabel:'Time (s)',ylabel:'Displacement (m)',left:90}),readout:'Period '+fmt(v.period)+' s · Total mechanical energy '+fmt(v.energy)+' J',formula:'T = 2π√(m/k); E = kA²/2.',note:'An ideal linear spring with no damping. Released from rest at x=A. Changing amplitude changes energy but not period in this model.'};
  return table('Pressure and buoyancy in a resting liquid',['Quantity','Value'],[['Gauge pressure at depth (Pa)',v.pressure],['Buoyant force, fully submerged (N)',v.buoyancy]],'Uniform incompressible liquid, g=10 m/s². Gauge pressure excludes atmospheric pressure. The specified volume is displaced volume; the object stays fully submerged.','pgauge = ρgh; Fb = ρgV; 1 L = 0.001 m³. Floating requires a separate force balance.');
 }
 if(index===0)return table('Heating without a phase change',['Quantity','Value'],[['Heat transferred into sample (J)',v.heat],['Final temperature (°C)',v.final]],'Starts at 20°C. Constant specific heat, no phase change, no work and no heat lost to the surroundings.','Q = mcΔT. A change of 1°C equals a change of 1 K; absolute Celsius and kelvin temperatures differ.');
 if(index===1)return table('Field from a fixed positive point charge',['Quantity','Value'],[['Field, away from source (N/C)',v.field],['Potential relative to infinity (V)',v.potential],['Force on test charge (N)',v.force]],'Source charge +2 μC. Probe is to its right; right is positive. The source is held fixed by an external constraint; this ideal model does not calculate its motion in response to the probe. Negative force means left.','E = kQ/r²; V = kQ/r; F = qE; k = 9×10⁹ N·m²/C². Field and potential do not depend on the test charge.');
 if(index===2)return table('Two resistors and an ideal voltage source',['Quantity','Value'],[['Connection',s.arrangement],['Equivalent resistance (Ω)',v.resistance],['Source current (A)',v.current],['Current through R1 (A)',v.i1],['Current through R2 (A)',v.i2],['Total power (W)',v.power]],'Only two ohmic resistors, ideal wires and an ideal constant-voltage source. Changing connections changes the total resistance.','Series: Req = R1+R2; parallel: 1/Req = 1/R1+1/R2. I = V/Req; P = VI.');
 if(index===3)return table('Two distinct magnetic models',['Quantity','Value'],[['Magnetic-force magnitude (N)',v.force],['Flux through a perpendicular loop (Wb)',v.flux]],'Positive charge moves right; field is into the screen, so force is upward. Loop area is separately controlled. Flux is BA only because the field is uniform and perpendicular.','For perpendicular motion, F = qvB. A magnetic force turns the velocity and does no work on the ideal point charge. |Φ| = BA; induction depends on CHANGE in flux.');
 if(index===4){
  // A ray diagram, as physics books draw one: a biconvex lens on the optical axis, both focal points, and the three
  // principal rays from the top of the object (parallel to the axis then through the far focus; through the centre;
  // through the near focus then parallel). Horizontal distances use 4 units per cm and heights 20 per cm; straight
  // lines stay straight under that stretch, so the rays still meet at the top of the image. They stop there, so that
  // the space beside the image stays clear for its label.
  const f=s.focal,c=290,ay=160,X=d=>c+d*4,Y=h=>ay-h*20,ox=X(-s.object),oy=Y(2),ix=X(v.image),iy=Y(v.height),RAY='#b86e10';
  const yl=oy+(ay-oy)*(c-ox)/(X(-f)-ox);
  const ray=pts=>{const [p,q]=pts,d=Math.hypot(q[0]-p[0],q[1]-p[1]),a=(q[0]-p[0])/d,b=(q[1]-p[1])/d,m=[(p[0]+q[0])/2+3*a,(p[1]+q[1])/2+3*b];
   return`<path d="${pts.map((p,i)=>(i?'L':'M')+r1(p[0])+' '+r1(p[1])).join('')}" fill="none" stroke="${RAY}" stroke-width="2" stroke-linejoin="round"/><path d="M${r1(m[0]-7*a+4*b)} ${r1(m[1]-7*b-4*a)}L${r1(m[0])} ${r1(m[1])}L${r1(m[0]-7*a-4*b)} ${r1(m[1]-7*b+4*a)}" fill="none" stroke="${RAY}" stroke-width="2" stroke-linejoin="round"/>`;};
  let body=`<path d="M30 ${ay}H500" fill="none" stroke="#8391a5" stroke-width="1.5"/>`+A.scene(`<path d="M${c} 68Q${c+18} ${ay} ${c} 252Q${c-18} ${ay} ${c} 68Z" ${A.paint('glass',{edge:A.MATERIAL.glassEdge,w:2})}/>`);
  body+=ray([[ox,oy],[c,oy],[ix,iy]])+ray([[ox,oy],[ix,iy]])+ray([[ox,oy],[c,yl],[ix,iy]]);
  for(const [x,dx,dy,anchor]of [[X(-f),-6,20,'end'],[X(f),6,-8,'start']])body+=`<circle cx="${r1(x)}" cy="${ay}" r="3.5" fill="${INK}"/>`+text(x+dx,ay+dy,'F',INK,anchor);
  body+=arrow(ox,ay,ox,oy)+(Math.abs(iy-ay)>=16?arrow(ix,ay,ix,iy,'#087f76'):line(ix,ay,ix,iy,'#087f76')+`<circle cx="${r1(ix)}" cy="${r1(iy)}" r="3.5" fill="#087f76"/>`);
  body+=text(c,45,'Converging lens')+text(ox,oy-12,'Object')+text(ix+10,iy+5,'Image',INK,'start')+text(c,286,'Image is on the opposite side and inverted');
  return{graph:M.graphic('Object and real image of a thin lens','A ray diagram. Horizontal distances use 4 pixels per cm; heights use 20 pixels per cm. The three principal rays from the top of the object, drawn as far as the image, meet at the top of the image. Object is outside the focal point.',body),readout:'Image distance '+fmt(v.image)+' cm · Magnification '+fmt(v.magnification)+' · Image height '+fmt(v.height)+' cm',formula:'1/f = 1/u + 1/v; m = −v/u; object height = +2 cm.',note:'Ideal thin converging lens with a real object at u>f. This control does not model virtual images. A negative image height indicates inversion.'};}
 return table('A photon and a photoelectric threshold',['Quantity','Value'],[['Photon energy (eV)',v.energy],['Threshold frequency (Hz)',v.threshold],['Emission',v.emits?'Possible':'No electrons emitted'],['Maximum electron kinetic energy if emitted (eV)',v.emits?v.kinetic:'Not applicable']], 'Ideal single-photon photoelectric model. Material work function is fixed for each chosen setting. Brightness changes photon number, not energy per photon at a fixed frequency.','Ephoton = hf; h = 4.14×10⁻¹⁵ eV·s; Kmax = hf − W when hf ≥ W.');
}
const api={values,model,format:fmt};if(typeof module==='object'&&module.exports)module.exports=api;else root.QuidencePhysicsFoundationModels=api;
})(typeof window==='undefined'?globalThis:window);

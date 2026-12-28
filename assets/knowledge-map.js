(function(root,factory){
  const data=typeof module==='object'&&module.exports?require('./knowledge-map-data.js'):root.QuidenceKnowledgeMapData;
  const api=factory(data);
  if(typeof module==='object'&&module.exports)module.exports=api;
  else{root.QuidenceKnowledgeMap=api;api.mount(root.document,root);}
})(typeof window==='object'?window:globalThis,function(data){
  'use strict';
  function courseCandidates(chapter,nodes){
    if(nodes.length!==1||!data.chapters[chapter]?.nodes.some(n=>n.id===nodes[0]))return[];
    if(chapter===1&&nodes[0]==='mathstats')return[];
    return Object.hasOwn(data.bindings,nodes[0])?data.bindings[nodes[0]].filter(id=>data.courses.some(c=>c.id===id)):[];
  }
  // A road between two places, as an SVG path that runs through no label. Places are {x, y, w, h}: centres and sizes
  // in the map's pixels; bounds is {width, height}. A road leaves the lower place at the middle of its top edge and
  // enters the upper place at the middle of its bottom edge as a gentle S-curve, when that curve keeps 5 px clear of
  // every other place. Otherwise it is routed: the cheapest way across an 8 px grid, where a step costs its length
  // times 1 plus a price: 1 within 10 px of another place, 30 within 5 px, 1,000 inside it or off the map. The way
  // starts and ends at a side of each place (the facing top and bottom sides cost least), is cut down to the fewest
  // corners that cross no more, and is drawn as a smooth curve through them, as round as it can be without crossing
  // more. Where every way crosses a place, the road takes the way that crosses least.
  // Work arrays for routing, kept between roads: every road of one map shares the grid of prices.
  const routing={key:'',grid:null,best:null,prev:null,done:null};
  function roadPath(from,to,others,bounds){
    const W=bounds.width,H=bounds.height,g=8,box=(p,m)=>[p.x-p.w/2-m,p.y-p.h/2-m,p.x+p.w/2+m,p.y+p.h/2+m],round=v=>Math.round(v*100)/100;
    const A=box(from,0),B=box(to,0),O=others.map(p=>box(p,0)),out=(b,x,y)=>Math.max(b[0]-x,x-b[2],b[1]-y,y-b[3]);
    // The price of a point: how far it lies outside the nearest other place (inside its own two places counts as inside).
    const price=(x,y)=>{if(x<2||y<2||x>W-2||y>H-2||out(A,x,y)<-1||out(B,x,y)<-1)return 1000;let e=Infinity;for(const b of O){const d=out(b,x,y);if(d<e)e=d;}return e<1?1000:e<5?30:e<10?1:0;};
    const at=(c,t)=>{const u=1-t;return[u*u*u*c[0][0]+3*u*u*t*c[1][0]+3*u*t*t*c[2][0]+t*t*t*c[3][0],u*u*u*c[0][1]+3*u*u*t*c[1][1]+3*u*t*t*c[2][1]+t*t*t*c[3][1]];};
    const span=(P,Q)=>Math.hypot(Q[0]-P[0],Q[1]-P[1]);
    // Walk a curve's points every 3 px or so, until f says stop; a curve's cost is the sum of its points' prices.
    const walk=(curves,f)=>{for(const c of curves){const n=Math.max(4,Math.ceil((span(c[0],c[1])+span(c[1],c[2])+span(c[2],c[3]))/3));for(let i=1;i<n;i++)if(f(price(...at(c,i/n))))return true;}return false;};
    const cost=(curves,limit=Infinity)=>{let s=0;walk(curves,p=>(s+=p)>limit);return s;};
    const svg=curves=>'M '+curves[0][0].map(round).join(' ')+curves.map(c=>' C '+c.slice(1).map(q=>q.map(round).join(' ')).join(', ')).join('');
    if(B[3]<=A[1]-8||A[3]<=B[1]-8){
      const up=B[3]<=A[1]-8,S=[from.x,up?A[1]:A[3]],E=[to.x,up?B[3]:B[1]],D=S[1]-E[1],plain=[[S,[S[0],S[1]-D*.42],[E[0],E[1]+D*.44],E]];
      if(!walk(plain,p=>p>=30))return svg(plain);
    }
    // The four sides of a place, each with its outward direction and a fee: the side facing the other place is free,
    // a side turned away costs up to 80 px of road, and the left and right sides cost 30 px more.
    const sides=(p,b,q)=>{const dx=q.x-p.x,dy=q.y-p.y,d=Math.hypot(dx,dy)||1;
      return [[[p.x,b[1]],[0,-1],0],[[p.x,b[3]],[0,1],0],[[b[0],p.y],[-1,0],30],[[b[2],p.y],[1,0],30]].map(([P,u,extra])=>({P,u,fee:extra+40*(1-(u[0]*dx+u[1]*dy)/d)}));};
    const cols=Math.max(1,Math.ceil(W/g)),rows=Math.max(1,Math.ceil(H/g)),N=cols*rows,all=O.concat([A,B]);
    const cell=([x,y])=>Math.min(rows-1,Math.max(0,Math.floor(y/g)))*cols+Math.min(cols-1,Math.max(0,Math.floor(x/g))),centre=c=>[(c%cols+.5)*g,(Math.floor(c/cols)+.5)*g];
    // The grid prices each cell by the nearest place of all, the road's own two included (its ends lie 11 px out).
    const key=W+' '+H+' '+all.map(b=>b.join()).sort().join(' ');
    if(routing.key!==key){
      const grid=new Float32Array(N);
      for(const b of all)for(let j=Math.max(0,Math.floor((b[1]-10)/g));j<Math.min(rows,Math.ceil((b[3]+10)/g));j++)for(let i=Math.max(0,Math.floor((b[0]-10)/g));i<Math.min(cols,Math.ceil((b[2]+10)/g));i++){
        const x=(i+.5)*g,y=(j+.5)*g;let e=Infinity;for(const q of all){const d=out(q,x,y);if(d<e)e=d;}grid[j*cols+i]=e<1?1000:e<5?30:e<10?1:0;
      }
      // Cells whose centre falls off the map, in the last column or row, are as dear as the inside of a place.
      for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){const x=(i+.5)*g,y=(j+.5)*g;if(x<2||y<2||x>W-2||y>H-2)grid[j*cols+i]=1000;}
      Object.assign(routing,{key,grid,best:new Float64Array(N),prev:new Int32Array(N),done:new Uint8Array(N)});
    }
    const grid=routing.grid;
    const starts=sides(from,A,to),ends=sides(to,B,from),stub=s=>cell([s.P[0]+s.u[0]*(g+3),s.P[1]+s.u[1]*(g+3)]),goal=new Map();
    for(const s of ends){const c=stub(s);if(!goal.has(c)||goal.get(c).fee>s.fee)goal.set(c,s);}
    // A* search: the guess is the straight 8-way distance to the nearest end, which never overestimates.
    const best=routing.best.fill(Infinity),prev=routing.prev.fill(-1),done=routing.done.fill(0),first=new Map(),hf=[],hc=[];
    const gi=[...goal.keys()].map(c=>c%cols),gj=[...goal.keys()].map(c=>Math.floor(c/cols)),DI=[1,-1,0,0,1,1,-1,-1],DJ=[0,0,1,-1,1,-1,1,-1],STEP=DI.map((d,k)=>(d&&DJ[k]?Math.SQRT2:1)*g);
    const guess=c=>{const i=c%cols,j=(c-i)/cols;let h=Infinity;for(let k=0;k<gi.length;k++){const dx=Math.abs(gi[k]-i),dy=Math.abs(gj[k]-j),d=dx+dy-(2-Math.SQRT2)*Math.min(dx,dy);if(d<h)h=d;}return h*g;};
    const push=(f,c)=>{let i=hf.length;hf.push(f);hc.push(c);while(i){const p=(i-1)>>1;if(hf[p]<=f)break;hf[i]=hf[p];hc[i]=hc[p];i=p;}hf[i]=f;hc[i]=c;};
    const pop=()=>{const c=hc[0],lf=hf.pop(),lc=hc.pop(),n=hf.length;if(n){let i=0;for(;;){let m=2*i+1;if(m>=n)break;if(m+1<n&&hf[m+1]<hf[m])m++;if(hf[m]>=lf)break;hf[i]=hf[m];hc[i]=hc[m];i=m;}hf[i]=lf;hc[i]=lc;}return c;};
    for(const s of starts){const c=stub(s);if(s.fee<best[c]){best[c]=s.fee;first.set(c,s);push(s.fee+guess(c),c);}}
    let end=null;
    while(hf.length){
      const c=pop();
      if(c<0){end=-1-c;break;}
      if(done[c])continue;done[c]=1;
      if(goal.has(c))push(best[c]+goal.get(c).fee,-1-c);
      const i=c%cols,j=(c-i)/cols;
      for(let k=0;k<8;k++){
        const ni=i+DI[k],nj=j+DJ[k];if(ni<0||nj<0||ni>=cols||nj>=rows)continue;
        // A diagonal step costs as much as the dearest of the cells it passes between, so no step cuts a place's corner.
        const n=nj*cols+ni;if(done[n])continue;const total=best[c]+STEP[k]*(1+(k<4?grid[n]:Math.max(grid[n],grid[j*cols+ni],grid[nj*cols+i])));
        if(total<best[n]){best[n]=total;prev[n]=c;push(total+guess(n),n);}
      }
    }
    if(end===null)return svg([[[from.x,A[1]],[from.x,A[1]],[to.x,B[3]],[to.x,B[3]]]]);
    const cells=[];for(let c=end;c>=0;c=prev[c])cells.unshift(c);
    const s0=first.get(cells[0]),e0=goal.get(end),points=[s0.P,...cells.map(centre),e0.P];
    // Keep only the corners, then cut out every corner whose short cut crosses no more than the way round it.
    const corners=points.filter((P,k)=>k===0||k===points.length-1||(points[k+1][0]-P[0])*(P[1]-points[k-1][1])!==(points[k+1][1]-P[1])*(P[0]-points[k-1][0]));
    const line=(P,Q,limit)=>cost([[P,P,Q,Q]],limit),legs=corners.slice(1).map((Q,k)=>line(corners[k],Q)),kept=[0];
    for(let k=0;k<corners.length-1;){
      let j=k+1,along=legs[k];
      while(j+1<corners.length&&line(corners[k],corners[j+1],along+legs[j]+2)<=along+legs[j]+2){along+=legs[j];j++;}
      kept.push(j);k=j;
    }
    const V=kept.map(k=>corners[k]),last=V.length-1,unit=(P,Q)=>{const d=span(P,Q)||1;return[(Q[0]-P[0])/d,(Q[1]-P[1])/d];};
    const T=V.map((P,k)=>k===0?s0.u:k===last?[-e0.u[0],-e0.u[1]]:unit(V[k-1],V[k+1]));
    const curve=a=>V.slice(0,-1).map((P,k)=>{const Q=V[k+1],L=span(P,Q),d=unit(P,Q),s=(t,i)=>i===0||i===last?Math.max(.3,Math.abs(t[0]*d[0]+t[1]*d[1])):1;
      return[P,[P[0]+T[k][0]*L*a*s(T[k],k),P[1]+T[k][1]*L*a*s(T[k],k)],[Q[0]-T[k+1][0]*L*a*s(T[k+1],k+1),Q[1]-T[k+1][1]*L*a*s(T[k+1],k+1)],Q];});
    const straight=cost(curve(0));
    for(const a of [.4,.3,.2,.1])if(cost(curve(a),straight+2)<=straight+2)return svg(curve(a));
    return svg(curve(0));
  }
  function topicPreview(chapter,id){if(!data.chapters[chapter]?.nodes.some(n=>n.id===id)||!Object.hasOwn(data.previews,id))return null;return data.previews[id];}
  function mount(document,window){
    const root=document.getElementById('knowledge-map'),catalog=window.QuidenceCourseCatalog;
    if(!root||!data||!catalog)return;
    const map=root.querySelector('.qa-map'),cities=root.querySelector('.qa-cities'),roads=root.querySelector('.qa-roads'),terrain=root.querySelector('.qa-terrain');
    const layerBar=root.querySelector('.qa-layers'),chapterBar=root.querySelector('.qa-chapters'),next=root.querySelector('.qa-next'),back=root.querySelector('.qa-back'),info=root.querySelector('.qa-focus-text');
    const courses=new Map(data.courses.filter(c=>catalog.COURSES[c.module]&&!catalog.COURSES[c.module].planned).map(c=>[c.id,c]));
    const language='en';let chapter=0,frontier=['prealgebra'],trail=[],activeLayer=null,chosenCourse=null,syncing=false,layoutFrame=null,routes={key:'',paths:new Map()};
    let selectedModule=document.querySelector('[data-learning-subject][aria-pressed="true"]')?.dataset.learningSubject||'pre-algebra';
    const current=()=>data.chapters[chapter],name=id=>current().nodes.find(n=>n.id===id)?.[language]||id;
    const children=ids=>[...new Set(current().links.filter(([a])=>ids.includes(a)).map(([,b])=>b))].filter(id=>!ids.includes(id));
    const bridgeTargets=()=>chapter<2?[...new Set(frontier.map(id=>data.bridges[chapter][id]).filter(Boolean))]:[];
    const snapshot=()=>({chapter,frontier:[...frontier],activeLayer});
    function remember(){trail.push(snapshot());if(trail.length>200)trail.shift();}
    function focusNodes(ids,layer=null,select=false){remember();frontier=ids;activeLayer=layer;chosenCourse=null;update(select);}
    function chooseChapter(index,targets=null){
      if(index===chapter)return;
      remember();chapter=index;frontier=targets?.length?targets:[...current().initial];activeLayer=null;chosenCourse=null;buildCities();update();
    }
    function selectSubject(module){
      if(selectedModule===module)return;
      const button=[...document.querySelectorAll('[data-learning-subject]')].find(b=>b.dataset.learningSubject===module);
      if(!button)return;
      syncing=true;try{button.click();selectedModule=module;}finally{syncing=false;}
    }
    function focusSubject(module,rememberPrevious=true){
      const course=[...courses.values()].find(c=>c.module===module);if(!course)return;
      if(rememberPrevious)remember();
      chapter=course.chapter;frontier=[course.node];activeLayer=null;chosenCourse=course.id;buildCities();update();
    }
    function buildCities(){
      cities.replaceChildren();layerBar.replaceChildren();
      for(const layer of current().groups){
        const button=document.createElement('button');button.type='button';button.className='qa-layer';button.dataset.layer=layer;
        button.addEventListener('click',()=>focusNodes(current().nodes.filter(n=>n.layer===layer).map(n=>n.id),layer));layerBar.append(button);
      }
      for(const node of [...current().nodes].sort((a,b)=>a.y-b.y)){
        const button=document.createElement('button');button.type='button';button.className='qa-node';button.dataset.node=node.id;button.append(document.createElement('span'));button.setAttribute('aria-controls','qa-topic-intro');
        button.addEventListener('click',()=>focusNodes([node.id],null,true));cities.append(button);
      }
    }
    function courseLink(module,kind){
      const card=document.querySelector('.subject-card[data-subject="'+module+'"]');
      const anchor=card?.querySelector(kind==='course'?'.subject-link':'.challenge-link');
      const url=new URL(anchor?.getAttribute('href')||catalog.COURSES[module][kind],window.location.href);
      return url.pathname+url.search+url.hash;
    }
    function renderSelection(w,select=false){
      const body=root.querySelector('.qa-course-body'),title=body.querySelector('.qa-course-title'),meta=body.querySelector('.qa-course-meta'),actions=body.querySelector('.qa-actions'),choices=body.querySelector('.qa-course-choices');
      let intro=root.querySelector('#qa-topic-intro');if(!intro){intro=document.createElement('div');intro.id='qa-topic-intro';intro.className='q-topic-intro';intro.setAttribute('aria-live','polite');root.querySelector('.qa-selection').append(intro);}
      intro.replaceChildren();const preview=frontier.length===1?topicPreview(chapter,frontier[0]):null;
      if(preview){const heading=document.createElement('strong'),description=document.createElement('p');heading.textContent=name(frontier[0]);description.textContent=preview[language];intro.append(heading,description);}
      const candidates=courseCandidates(chapter,frontier).filter(id=>courses.has(id));
      if(!candidates.includes(chosenCourse))chosenCourse=candidates.find(id=>courses.get(id).module===selectedModule)||candidates[0]||null;
      const course=chosenCourse?courses.get(chosenCourse):null;
      root.dataset.selectedCourse=course?.module||'';
      title.textContent=course?w.course+course[language]:frontier.length===1?w.future:w.pick;
      meta.textContent=course?(['number-theory','discrete-math','probability','ac01','coordinate-geometry','algorithms','integrated-science','quantitative','contest-problems','accounting'].includes(course.module)?course.scope[language]:w.report):frontier.length===1?w.futureMeta:'';
      actions.hidden=!course;choices.replaceChildren();choices.hidden=candidates.length<2;
      for(const id of candidates){
        if(candidates.length<2)break;
        const button=document.createElement('button');button.type='button';button.className='qa-course-choice';button.textContent=courses.get(id)[language];button.setAttribute('aria-pressed',String(id===chosenCourse));
        button.addEventListener('click',()=>{chosenCourse=id;update(true);});choices.append(button);
      }
      const learn=root.querySelector('.qa-learn'),diagnose=root.querySelector('.qa-diagnose');
      if(course){learn.textContent=w.learn;learn.onclick=diagnose.onclick=()=>selectSubject(course.module);learn.href=courseLink(course.module,'course');diagnose.hidden=!catalog.COURSES[course.module].challenge;if(!diagnose.hidden)diagnose.href=courseLink(course.module,'challenge');else diagnose.removeAttribute('href');if(select)selectSubject(course.module);}
      else{if(preview){const module=preview.relatedModule,c=catalog.COURSES[module],links=document.createElement('div');links.className='qa-topic-links';const note=document.createElement('small');note.textContent='Concept introduction. This related starting course does not cover the full advanced branch.';intro.append(note);
        const related=document.createElement('a');related.href=courseLink(module,'course');related.textContent='Related start: '+c.title;const subjects=document.createElement('a');subjects.href='?view=courses#subject-'+module;subjects.dataset.mapSubjects=module;subjects.textContent='View subject →';links.append(related,subjects);intro.append(links);}
        learn.onclick=diagnose.onclick=null;learn.removeAttribute('href');diagnose.removeAttribute('href');}
    }
    function update(select=false){
      const w=data.words[language],following=children(frontier),parents=current().links.filter(([,b])=>frontier.includes(b)).map(([a])=>a),related=new Set([...frontier,...following,...parents]);
      for(const button of cities.querySelectorAll('button')){
        const available=courseCandidates(chapter,[button.dataset.node]).some(id=>courses.has(id));
        button.querySelector('span').textContent=name(button.dataset.node);button.setAttribute('aria-label',name(button.dataset.node)+'. '+(available?w.available:w.explore));
        button.setAttribute('aria-pressed',String(frontier.includes(button.dataset.node)));button.classList.toggle('qa-neighbor',related.has(button.dataset.node));button.classList.toggle('qa-available',available);
      }
      const groupLabel=activeLayer?w.layers[chapter][current().groups.indexOf(activeLayer)]:null;
      info.querySelector('strong').textContent=w.focus+(groupLabel||frontier.map(name).join(' · '));
      info.querySelector('span').textContent=groupLabel?w.group+related.size+' '+w.topics:following.length?w.toward+following.map(name).join(' · '):w.end;
      next.textContent=following.length?w.next:bridgeTargets().length?w.continue:w.next;next.disabled=!following.length&&!bridgeTargets().length;back.textContent=w.back;back.disabled=!trail.length;
      for(const element of root.querySelectorAll('[data-copy]'))element.textContent=w[element.dataset.copy];
      for(const button of chapterBar.querySelectorAll('button')){button.textContent=w.chapters[Number(button.dataset.chapter)];button.setAttribute('aria-pressed',String(Number(button.dataset.chapter)===chapter));}
      for(const [index,button]of [...layerBar.querySelectorAll('button')].entries()){button.textContent=w.layers[chapter][index];button.setAttribute('aria-pressed',String(button.dataset.layer===activeLayer));}
      root.lang=language;root.dataset.chapter=String(chapter);
      map.setAttribute('aria-label','Knowledge grows from bottom to top');
      chapterBar.setAttribute('aria-label','Connected knowledge maps');
      layerBar.setAttribute('aria-label','Knowledge branches');
      roads.setAttribute('aria-label','Solid routes: common foundations. Dashed routes: connections and applications.');
      renderSelection(w,select);scheduleLayout();
    }
    function svgPath(d,stroke,width,dashed=false){
      const path=document.createElementNS('http://www.w3.org/2000/svg','path');path.setAttribute('d',d);path.setAttribute('fill','none');path.setAttribute('stroke',stroke);path.setAttribute('stroke-width',width);if(dashed)path.setAttribute('stroke-dasharray','4 5');return path;
    }
    function layout(){
      const width=map.clientWidth,first=cities.querySelector('button');if(!width||!first||root.hidden)return;
      const compact=width<430,nodeWidth=first.offsetWidth,baseHeight=compact?current().height+240:current().height,placed=[],positions=new Map();
      for(const node of [...current().nodes].sort((a,b)=>b.y-a.y)){
        const x=Math.max(nodeWidth/2+5,Math.min(width-nodeWidth/2-5,node.x*width)),height=cities.querySelector('[data-node="'+node.id+'"]').offsetHeight;
        let y=38+node.y*(baseHeight-76);
        const parents=current().links.filter(([,b])=>b===node.id).map(([a])=>positions.get(a)).filter(Boolean);
        if(parents.length)y=Math.min(y,...parents.map(p=>p.y-Math.max(60,(height+p.height)/2+14)));
        while(placed.some(p=>Math.abs(p.x-x)<nodeWidth+10&&Math.abs(p.y-y)<(height+p.height)/2+14))y-=14;
        positions.set(node.id,{x,y,height});placed.push({x,y,height});
      }
      const minY=Math.min(...placed.map(p=>p.y-p.height/2)),offset=minY<15?15-minY:0,height=baseHeight+offset;
      map.style.height=height+'px';for(const position of positions.values())position.y+=offset;
      for(const button of cities.querySelectorAll('button')){const p=positions.get(button.dataset.node);button.style.left=p.x+'px';button.style.top=p.y+'px';}
      for(const svg of [roads,terrain]){svg.setAttribute('viewBox','0 0 '+width+' '+height);svg.replaceChildren();}
      // Unlabeled decorative region fills were removed; branches and the legend carry the meaning.
      const ordered=[...current().links].sort((a,b)=>Number(frontier.includes(a[0])||frontier.includes(a[1]))-Number(frontier.includes(b[0])||frontier.includes(b[1])));
      const places=new Map([...positions].map(([id,p])=>[id,{x:p.x,y:p.y,w:nodeWidth,h:p.height}]));
      // Roads depend only on where the places stand, so each arrangement is routed once, not again on every click.
      const key=width+' '+height+' '+[...places].map(([id,p])=>[id,p.x,p.y,p.w,p.h].join()).join(' ')+' '+current().links.map(([a,b])=>a+'>'+b).join(' ');
      if(routes.key!==key)routes={key,paths:new Map()};
      for(const [a,b,type]of ordered){
        const bright=frontier.includes(a)||frontier.includes(b);
        if(!routes.paths.has(a+'>'+b))routes.paths.set(a+'>'+b,roadPath(places.get(a),places.get(b),[...places].filter(([id])=>id!==a&&id!==b).map(([,p])=>p),{width,height}));
        const path=svgPath(routes.paths.get(a+'>'+b),bright?'var(--qa-green)':'var(--qa-road)',bright?2.3:1.2,type==='r');
        path.setAttribute('opacity',bright?'1':'.88');path.dataset.from=a;path.dataset.to=b;path.dataset.relationship=type==='r'?'connection':'foundation';roads.append(path);
      }
    }
    function scheduleLayout(){if(layoutFrame!==null)return;layoutFrame=window.requestAnimationFrame(()=>{layoutFrame=null;layout();});}
    for(let index=0;index<data.chapters.length;index++){
      // A map that continues the one before it shows an arrow before its tab; a separate map shows none. The arrow
      // belongs to the tab, so a wrapped row never ends in one.
      const button=document.createElement('button');button.type='button';button.dataset.chapter=index;button.className='qa-chapter';if(index&&!data.chapters[index].separate)button.classList.add('qa-continues');
      button.addEventListener('click',()=>chooseChapter(index));chapterBar.append(button);
    }
    next.addEventListener('click',()=>{const following=children(frontier),targets=bridgeTargets();if(following.length)focusNodes(following);else if(targets.length)chooseChapter(chapter+1,targets);});
    back.addEventListener('click',()=>{const previous=trail.pop();if(previous){chapter=previous.chapter;frontier=previous.frontier;activeLayer=previous.activeLayer;chosenCourse=null;buildCities();update();}});
    document.addEventListener('quidence:subject',event=>{selectedModule=event.detail.subject;if(!syncing)focusSubject(selectedModule);});
        document.addEventListener('quidence:home-view',scheduleLayout);
    root.hidden=false;focusSubject(selectedModule,false);
    new window.ResizeObserver(scheduleLayout).observe(map);document.fonts?.ready.then(scheduleLayout);
    return{layout:scheduleLayout};
  }
  return{courseCandidates,topicPreview,roadPath,mount};
});


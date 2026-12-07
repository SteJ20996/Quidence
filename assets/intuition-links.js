(function(){'use strict';const script=document.currentScript,root=new URL('../',script.src),D=window.IntuitionData;if(!D)return;
// Every Intuition Lab question whose course is this page, in the lab's order, read from each question's own course link.
// Geometry has two questions, so its page lists both; every other course has one.
const here=location.pathname.replace(/index\.html$/,''),items=D.filter(d=>d.course&&new URL(d.course,root).pathname===here);if(!items.length)return;let panel;
// The panel goes before the page's main content, after its header. Before an
// app has drawn its main content, it goes right under the app's header, so the header and logo do not move.
const copy={en:['INTUITION LAB','Intuition Lab','Explore the question →']};
function place(el){const main=document.querySelector('main'),app=document.querySelector('#app'),header=app?.querySelector('.site-header');if(main)main.before(el);else if(header)header.after(el);else if(app)app.before(el);else document.body.append(el);}
function link(d,c){const a=document.createElement('a');a.href=new URL('intuition/#'+d.id,root);a.textContent=c[2];return a;}
function render(){const lang='en',c=copy[lang];panel=document.createElement('aside');panel.className='intuition-subject-entry';panel.setAttribute('data-no-translate','');panel.setAttribute('aria-label',c[1]);
 const label=document.createElement('span');label.className='intuition-entry-label';label.textContent=c[0];
 if(items.length===1){const d=items[0],title=document.createElement('div'),heading=document.createElement('h2');heading.textContent=d.title[lang];title.append(label,heading);panel.append(title,link(d,c));}
 else{
  // Several questions: one row each, its title and its own link. Each link's name adds its question, so a list of the
  // page's links tells them apart; the visible words stay first in the name.
  panel.classList.add('intuition-several');panel.append(label);
  for(const d of items){const row=document.createElement('div'),heading=document.createElement('h2'),a=link(d,c);row.className='intuition-entry-question';heading.id='intuition-entry-'+d.id;heading.textContent=d.title[lang];a.id=heading.id+'-link';a.className='intuition-entry-go';a.setAttribute('aria-labelledby',a.id+' '+heading.id);row.append(heading,a);panel.append(row);}
 }
 place(panel);}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',render,{once:true});else render();
})();

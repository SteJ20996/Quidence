(function(root){
'use strict';
// Two problems divided by a word, which a page cannot draw as a fraction, so they now divide with ÷: Introductory
// physics ph-c01 ("displacement/time", "distance/time"; problem version physics-items-2) and Geometry ge-c01
// ("area(ADE)/area(ABC)"). Nothing else in either problem changes. The other problems are carried over unchanged;
// every earlier module and saved session keeps its published version.
const old=typeof module==='object'&&module.exports?require('./challenge-bank-v17.js'):root.QuidenceChallengeBankV17;
const VERSION='quidence-challenges-18';
const reword=(module,id,version,pairs)=>{const m=old.MODULES[module];if(m.tasks.filter(t=>t.id===id).length!==1)throw new Error(id+' is not in '+module);
 return{...m,tasks:m.tasks.map(t=>{if(t.id!==id)return t;let prompt=t.prompt;for(const[from,to]of pairs){if(!prompt.includes(from))throw new Error(id+' no longer holds its published prompt');prompt=prompt.replace(from,to);}return{...t,version,prompt};})};};
const MODULES={...old.MODULES,
 physics:reword('physics','ph-c01','physics-items-2',[['average velocity = displacement/time','average velocity = displacement ÷ time'],['average speed = distance/time','average speed = distance ÷ time']]),
 geometry:reword('geometry','ge-c01',VERSION,[['give area(ADE)/area(ABC)','give area(ADE) ÷ area(ABC)']])};
const api={VERSION,MODULES,HISTORY:{...old.HISTORY,[old.VERSION]:old.MODULES},SOURCE_FILES:[...old.SOURCE_FILES,'assets/challenge-bank-v17.js']};
if(typeof module==='object'&&module.exports)module.exports=api;else root.QuidenceChallengeBank=api;
})(typeof window==='undefined'?globalThis:window);

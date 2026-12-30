(function(root){
'use strict';
// Basic Logic joined in quidence-projects-7. quidence-projects-8 rewords one Basic Logic rule;
// every earlier module and saved session keeps its published version.
const old=typeof module==='object'&&module.exports?require('./project-bank-v6.js'):root.QuidenceProjectBankV6;
const logic=typeof module==='object'&&module.exports?require('./basic-logic-project-bank.js'):root.QuidenceBasicLogicProjects;
const accounting=typeof module==='object'&&module.exports?require('./accounting-project-bank.js'):root.QuidenceAccountingProjects;
const EIGHTH={...old.MODULES,...logic.PROJECTS};
const PREVIOUS={...old.MODULES,...logic.PUBLISHED['basic-logic-projects-1']};
// quidence-projects-9 rewrites the relations in Introductory Physics' ph-p01 so that both fractions in the sentence are
// drawn stacked: "a=Fnet/m" and "tstop/2" kept their slash beside a stacked (0−v₀)/a. The relations are the same.
// Version 8 keeps the wording it published, so a project saved with it reopens unchanged.
// Financial Accounting joins in quidence-projects-10. Every other subject is as it was in version 9.
const VERSION='quidence-projects-10';
const RELATIONS_V1='Use a=Fnet/m, tstop=(0−v₀)/a and braking distance=(v₀+0)tstop/2.';
const RELATIONS_V2='Use Fnet=ma, tstop=(0−v₀)/a and braking distance=(v₀+0)/2×tstop.';
const revise=t=>{if(t.id!=='ph-p01')return t;if(!t.prompt.includes(RELATIONS_V1))throw new Error('ph-p01 no longer holds its published relations');return{...t,version:'physics-items-2',prompt:t.prompt.replace(RELATIONS_V1,RELATIONS_V2)};};
const NINTH={...EIGHTH,physics:{...EIGHTH.physics,tasks:EIGHTH.physics.tasks.map(revise)}};
const MODULES={...NINTH,...accounting.PROJECTS};
const api={VERSION,MODULES,HISTORY:{...old.HISTORY,[old.VERSION]:old.MODULES,'quidence-projects-7':PREVIOUS,'quidence-projects-8':EIGHTH,'quidence-projects-9':NINTH},SOURCE_FILES:[...old.SOURCE_FILES,'assets/project-bank-v6.js','assets/basic-logic-project-bank.js','assets/accounting-project-bank.js']};
if(typeof module==='object'&&module.exports)module.exports=api;else root.QuidenceProjectBank=api;
})(typeof window==='undefined'?globalThis:window);

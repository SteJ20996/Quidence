(function(root){
'use strict';
// Legacy persistence identifiers are intentionally retained; see BRAND_MIGRATION.md.
const KEYS={
 'quidence-coordinate-project-studio-v1':{label:'Coordinate Geometry projects'},
 'quidence-text-dictation-v1':{label:'Reviewed English dictation'},
 'quidence-college-voice-demo-v1':{label:'Math Voice Lab: six subjects'},
 'quidence_intuition_v1':{label:'Intuition Lab',schema:'quidence_intuition_v1'},
 'quidence_quick_rounds_v1':{label:'Quantitative Reasoning: quick rounds',schema:'quidence_quick_rounds_v1'},
 'quidence_accounting_books_v1':{label:'Financial Accounting: a shop’s books',schema:'quidence_accounting_books_v1'},
 'quidence_ac01_food_trucks_v1':{label:'Game Theory: food trucks',schema:'quidence_ac01_projects_v1'},
 'quidence_ac01_shared_printer_v1':{label:'Game Theory: shared printer',schema:'quidence_ac01_projects_v1'},
 'quidence_ac01_missed_deadline_v1':{label:'Game Theory: missed deadline',schema:'quidence_ac01_projects_v1'},
 'quidence:number-theory-preview:v1':{label:'Number Theory projects'},
 'quidence:discrete-math:v1':{label:'Discrete Mathematics projects'},
 'quidence:probability:v1':{label:'Probability projects'},
 'quidence:algorithms:v1':{label:'Algorithms work'},
 'quidence:cross-disciplinary:v1':{label:'Cross-disciplinary projects'},
 'quidence_contest_problems_v1':{label:'Contest Problem Solving',schema:'quidence_contest_problems_v1'},
 cluevera_project_portfolio_v1:{label:"Field projects",schema:"cluevera_project_portfolio_v1"},
 cluevera_challenge_portfolio_v1:{label:'Diagnostic challenges',schema:'cluevera_challenge_portfolio_v1'},
 cluevera_algebra_progress_v06:{label:'Visual algebra activities',schema:'cluevera_algebra_progress_v06'},
 aa01_2_beta01_draft_v1:{label:'Vector diagnostic',schema:1},
 ab01_beta02_matrix_session_v1:{label:'Matrix learning',schema:2},
 ac01_beta01_session_v1:{label:'Game Theory',schema:'ac01_beta01_session_v1'},
 ad01_beta01_session_v1:{label:'Calculus',schema:'ad01_beta01_session_v1'},
 ae01_beta01_session_v1:{label:'Statistics',schema:'ae01_beta01_session_v1'},
 af01_beta01_session_v1:{label:'Pre-calculus',schema:'af01_beta01_session_v1'},
 'pre-algebra_beta01_session_v1':{label:'Pre-Algebra',schema:'pre-algebra_beta01_session_v1'},
 'algebra-1_beta01_session_v1':{label:'Algebra I',schema:'algebra-1_beta01_session_v1'},
 geometry_beta01_session_v1:{label:'Geometry',schema:'geometry_beta01_session_v1'},
 'algebra-2_beta01_session_v1':{label:'Algebra II',schema:'algebra-2_beta01_session_v1'},
 'basic-logic_beta01_session_v1':{label:'Basic Logic',schema:'basic-logic_beta01_session_v1'},
 'physics-1_beta01_session_v1':{label:'Physics 1 Foundations',schema:'physics-1_beta01_session_v1'},
 'physics-2_beta01_session_v1':{label:'Physics 2 Foundations',schema:'physics-2_beta01_session_v1'},
 'integrated-science_beta01_session_v1':{label:'Integrated Science 6–10',schema:'integrated-science_beta01_session_v1'},
 'quantitative_beta01_session_v1':{label:'Quantitative Reasoning',schema:'quantitative_beta01_session_v1'},
 accounting_beta01_session_v1:{label:'Financial Accounting',schema:'accounting_beta01_session_v1'},
 physics_beta01_session_v1:{label:'Physics',schema:'physics_beta01_session_v1'},
 microeconomics_beta01_session_v1:{label:'Microeconomics',schema:'microeconomics_beta01_session_v1'},
 cluevera_foundation_portfolio_v1:{label:'Foundation checks',schema:'cluevera_foundation_portfolio_v1'},
 cluevera_saved_reports_v1:{label:'Saved reports',schema:'cluevera_saved_reports_v1'},
 cluevera_learning_goal_v1:{label:'Learning request',schema:'cluevera_learning_goal_v1'}
};
const MAX_RECORD_BYTES=2*1024*1024;
function valid(key,value){if(!Object.hasOwn(KEYS,key)||typeof value!=='string'||value.length>MAX_RECORD_BYTES)return false;try{const v=JSON.parse(value);return !!v&&typeof v==='object'&&!Array.isArray(v)&&(KEYS[key].schema===undefined||v.schema===KEYS[key].schema);}catch{return false;}}
const api={KEYS,MAX_RECORD_BYTES,valid};if(typeof module==='object'&&module.exports)module.exports=api;else root.QuidenceSyncPolicy=api;
})(typeof window==='undefined'?globalThis:window);

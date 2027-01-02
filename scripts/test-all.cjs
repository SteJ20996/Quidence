'use strict';
const path = require('node:path');
// Every test file must be run by some script: a file left off these lists would pass silently without ever running.
{const fs=require('node:fs'),dir=path.join(__dirname,'../tests'),runners=fs.readdirSync(__dirname).filter(f=>f.endsWith('.cjs')).map(f=>fs.readFileSync(path.join(__dirname,f),'utf8')).join('\n')+fs.readFileSync(path.join(__dirname,'../package.json'),'utf8');
 const missing=fs.readdirSync(dir).filter(f=>/\.test\.(c|m)?js$/.test(f)&&!runners.includes(f));if(missing.length){console.error('Test files that no script runs: '+missing.join(', '));process.exit(1);}}
const intuition = require('node:child_process').spawnSync(process.execPath,['--test',path.join(__dirname,'../tests/intuition.test.cjs')],{stdio:'inherit'});if(intuition.status!==0)process.exit(intuition.status??1);
const {spawnSync} = require('node:child_process');
for (const script of ['test-aa01.cjs', 'test-ab01.cjs', 'test-ac01.cjs', 'test-ad01.cjs', 'test-foundations.cjs', 'test-new-subjects.cjs', 'test-number-theory.cjs']) {
  const result = spawnSync(process.execPath, [path.join(__dirname, script)], {stdio: 'inherit'});
  if (result.error) throw result.error;
  if (result.status !== 0) process.exit(result.status ?? 1);
}


const sync = spawnSync(process.execPath, ['--test', path.join(__dirname,'../tests/backend-sync.test.cjs'),path.join(__dirname,'../tests/sync-client.test.cjs')], {stdio:'inherit'});if(sync.status!==0)process.exit(sync.status??1);

const diagnostic = spawnSync(process.execPath, ['--test', path.join(__dirname,'../tests/challenges.test.cjs')], {stdio:'inherit'});if(diagnostic.status!==0)process.exit(diagnostic.status??1);

const projects = spawnSync(process.execPath, ['--test',path.join(__dirname,'../tests/projects.test.cjs'),path.join(__dirname,'../tests/published-banks.test.cjs')], {stdio:'inherit'});if(projects.status!==0)process.exit(projects.status??1);

const hardening=spawnSync(process.execPath,['--test',path.join(__dirname,'../tests/site-audit-20261101.test.cjs'),path.join(__dirname,'../tests/deep-audit-20261101.test.cjs'),path.join(__dirname,'../tests/statistics-sampling.test.cjs'),path.join(__dirname,'../tests/fractions.test.cjs'),path.join(__dirname,'../tests/quantity-names.test.cjs'),path.join(__dirname,'../tests/algorithms.test.cjs'),path.join(__dirname,'../tests/integrated-science.test.cjs'),path.join(__dirname,'../tests/quantitative.test.cjs'),path.join(__dirname,'../tests/accounting.test.cjs'),path.join(__dirname,'../tests/step-answers.test.cjs'),path.join(__dirname,'../tests/ac01-restoration.test.cjs'),path.join(__dirname,'../tests/game-projects.test.cjs'),path.join(__dirname,'../tests/knowledge-map.test.cjs'),path.join(__dirname,'../tests/brand-compat.test.cjs'),path.join(__dirname,'../tests/security.test.cjs'),path.join(__dirname,'../tests/csp.test.cjs'),path.join(__dirname,'../tests/local-records.test.cjs'),path.join(__dirname,'../tests/explanation-policy.test.cjs'),path.join(__dirname,'../tests/account-ui.test.cjs')],{stdio:'inherit'});if(hardening.status!==0)process.exit(hardening.status??1);

const inventory=spawnSync(process.execPath,[path.join(__dirname,"build-source-ledger.cjs"),"--check"],{stdio:"inherit"});if(inventory.status!==0)process.exit(inventory.status??1);
const decisions=spawnSync(process.execPath,['--test',path.join(__dirname,'../tests/source-decisions.test.cjs')],{stdio:'inherit'});if(decisions.status!==0)process.exit(decisions.status??1);

const englishOnly=spawnSync(process.execPath,['--test',path.join(__dirname,'../tests/english-only.test.cjs')],{stdio:'inherit'});if(englishOnly.status!==0)process.exit(englishOnly.status??1);

const seo=spawnSync(process.execPath,["--test",path.join(__dirname,"../tests/seo.test.cjs"),path.join(__dirname,"../tests/handouts.test.cjs"),path.join(__dirname,"../tests/topics.test.cjs"),path.join(__dirname,"../tests/course-codes.test.cjs")],{stdio:"inherit"});if(seo.status!==0)process.exit(seo.status??1);

const themes=spawnSync(process.execPath,['--test',path.join(__dirname,'../tests/themes.test.cjs')],{stdio:'inherit'});if(themes.status!==0)process.exit(themes.status??1);
const dialogue=spawnSync(process.execPath,['--test',path.join(__dirname,'../tests/dialogue-language.test.cjs'),path.join(__dirname,'../tests/calculus-dialogue.test.mjs'),path.join(__dirname,'../tests/calculus-recorder.test.mjs')],{stdio:'inherit'});if(dialogue.status!==0)process.exit(dialogue.status??1);

const voice=require('node:child_process').spawnSync(process.execPath,['--test',path.join(__dirname,'../tests/math-voice-release.test.cjs'),path.join(__dirname,'../demos/college-voice-lab/tests/models.test.js')],{stdio:'inherit'});if(voice.status!==0)process.exit(voice.status??1);

const speech=spawnSync(process.execPath,['--test',path.join(__dirname,'../tests/speech-review.test.cjs')],{stdio:'inherit'});if(speech.status!==0)process.exit(speech.status??1);

const coordinate=spawnSync(process.execPath,['--test',path.join(__dirname,'../tests/coordinate-core.test.mjs'),path.join(__dirname,'../tests/coordinate-content.test.mjs'),path.join(__dirname,'../tests/coordinate-lessons.test.mjs'),path.join(__dirname,'../tests/coordinate-integration.test.cjs')],{stdio:'inherit'});if(coordinate.status!==0)process.exit(coordinate.status??1);
const discrete=spawnSync(process.execPath,['--test',path.join(__dirname,'../tests/discrete-math.test.cjs')],{stdio:'inherit'});if(discrete.status!==0)process.exit(discrete.status??1);
const probability=spawnSync(process.execPath,['--test',path.join(__dirname,'../tests/probability.test.cjs')],{stdio:'inherit'});if(probability.status!==0)process.exit(probability.status??1);
const goingBack=spawnSync(process.execPath,['--test',path.join(__dirname,'../tests/go-back.test.cjs')],{stdio:'inherit'});if(goingBack.status!==0)process.exit(goingBack.status??1);
const contest=spawnSync(process.execPath,['--test',path.join(__dirname,'../tests/contest-problems.test.cjs'),path.join(__dirname,'../tests/contest-methods.test.cjs'),path.join(__dirname,'../tests/contest-review.test.cjs')],{stdio:'inherit'});if(contest.status!==0)process.exit(contest.status??1);
const cross=spawnSync(process.execPath,['--test',path.join(__dirname,'../tests/cross-disciplinary.test.cjs')],{stdio:'inherit'});if(cross.status!==0)process.exit(cross.status??1);

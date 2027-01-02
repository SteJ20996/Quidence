'use strict';
const path=require('node:path'),{spawnSync}=require('node:child_process');
// course-catalog.test.cjs builds the course pages again in place, in several passes. Beside other tests, one of them
// could read a page that is only half written (minus-signs.test.cjs did, on 2 January 2027), so it runs first, alone.
const catalog=spawnSync(process.execPath,['--test',path.join(__dirname,'../tests/course-catalog.test.cjs')],{stdio:'inherit'});if(catalog.status!==0)process.exit(catalog.status??1);
const result=spawnSync(process.execPath,['--test',path.join(__dirname,'../tests/new-subjects.test.cjs'),path.join(__dirname,'../tests/physics.test.cjs'),path.join(__dirname,'../tests/physics-tracks.test.cjs'),path.join(__dirname,'../tests/physics-review.test.cjs'),path.join(__dirname,'../tests/hub-filters.test.cjs'),path.join(__dirname,'../tests/learning-handoff.test.cjs'),path.join(__dirname,'../tests/graphics-audit.test.cjs'),path.join(__dirname,'../tests/minus-signs.test.cjs'),path.join(__dirname,'../tests/knowledge-map.test.cjs')],{stdio:'inherit'});process.exit(result.status??1);

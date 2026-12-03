'use strict';
// Builds the human-review packet of the contest problems: a page (scripts/contest-review-page.html) and its data,
// packet.json, written to the folder given. The page is published as a private artifact where a reviewer records keep,
// revise or withdraw for each problem; scripts/import-contest-review.cjs copies those decisions back into
// review/source-decisions/contest-human-review.json. The output is generated, so it is not committed.
//   node scripts/build-contest-review-packet.cjs <folder>
const fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..'),{packet}=require('./contest-review.cjs');

function figureCss(){
 // The figures use the classes of the contest page, so the packet copies those rules rather than restyling them: the
 // first run of .figure and .fig- lines, which is outside any media query.
 const lines=fs.readFileSync(path.join(root,'courses/contest-problems/style.css'),'utf8').split('\n'),is=l=>/^\.(figure|fig-)/.test(l);
 const from=lines.findIndex(is),to=lines.findIndex((l,i)=>i>from&&!is(l));
 if(from<0||to<0)throw new Error('No figure rules found in courses/contest-problems/style.css');
 return lines.slice(from,to).join('\n');
}

function build(){
 const items=packet(),{FIGURES}=require('../courses/contest-problems/bank.js');
 const keys=[...new Set(items.map(p=>p.figure).filter(Boolean))];
 for(const k of keys)if(!/^[a-z0-9-]+$/.test(k)||typeof FIGURES[k]!=='function')throw new Error('Unknown figure '+k);
 // The figures are Quidence's own drawings, so they go into the page as markup; everything in packet.json is shown
 // as text.
 const figures=keys.map(k=>`<template id="fig-${k}">${FIGURES[k]()}</template>`).join('\n');
 const page=fs.readFileSync(path.join(__dirname,'contest-review-page.html'),'utf8').replace('/*FIGURE_CSS*/',figureCss()).replace('<!--FIGURES-->',figures);
 return{page,data:JSON.stringify(items,null,1)+'\n',items};
}

if(require.main===module){
 const out=process.argv[2];
 if(!out){console.error('Usage: node scripts/build-contest-review-packet.cjs <folder>');process.exit(2);}
 const {page,data,items}=build();
 fs.mkdirSync(out,{recursive:true});
 fs.writeFileSync(path.join(out,'index.html'),page);
 fs.writeFileSync(path.join(out,'packet.json'),data);
 console.log(JSON.stringify({problems:items.length,readFirst:items.filter(p=>p.lookFirst).map(p=>p.id),page:path.join(out,'index.html'),bytes:{page:Buffer.byteLength(page),packet:Buffer.byteLength(data)}}));
}
module.exports={build,figureCss};

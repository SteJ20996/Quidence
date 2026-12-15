'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const Data=require('../assets/knowledge-map-data.js'),Map=require('../assets/knowledge-map.js'),Catalog=require('../assets/course-catalog.js');
test('every map route and region refers to a unique topic in the same chapter',()=>{
 for(const chapter of Data.chapters){
  const ids=new Set(chapter.nodes.map(n=>n.id));assert.equal(ids.size,chapter.nodes.length);
  for(const node of chapter.nodes){assert(Number.isFinite(node.x)&&Number.isFinite(node.y));assert(node.en&&node.es===undefined);}
  for(const [a,b]of chapter.links){assert(ids.has(a),a);assert(ids.has(b),b);assert.notEqual(a,b);}
  for(const region of chapter.regions)for(const id of region)assert(ids.has(id),id);
  for(const id of chapter.initial)assert(ids.has(id),id);
 }
});
test('map course starts use the current courses and keep advanced directions exploratory',()=>{
 assert.deepEqual(Data.courses.map(c=>c.module).sort(),Object.keys(Catalog.COURSES).sort());
 for(const course of Data.courses){assert(Data.chapters[course.chapter].nodes.some(n=>n.id===course.node));assert(Map.courseCandidates(course.chapter,[course.node]).includes(course.id));}
 assert.deepEqual(Map.courseCandidates(1,['real']),[]);
 assert.deepEqual(Map.courseCandidates(1,['number']),['number-theory']);
 assert.deepEqual(Map.courseCandidates(1,['mathstats']),[]);
 assert.deepEqual(Map.courseCandidates(2,['nuclear']),[]);
 assert.deepEqual(Map.courseCandidates(0,['algebra1','geometry']),[]);
 assert.deepEqual(Map.courseCandidates(0,['__proto__']),[]);
 assert.deepEqual(Map.courseCandidates(999,['operations']),[]);
 assert.deepEqual(Map.courseCandidates(2,['physics']),['physics1','physics2','integratedscience']);
});
test('continuing upward only crosses to the matching concepts on the next chapter',()=>{
 for(const [index,bridge]of Data.bridges.entries())for(const [from,to]of Object.entries(bridge)){
  assert(Data.chapters[index].nodes.some(n=>n.id===from));assert(Data.chapters[index+1].nodes.some(n=>n.id===to));
 }
 assert.equal(Data.bridges[0].geometry,undefined);assert.equal(Data.bridges[1].real,undefined);
});

test('every topic has an English introduction and a real related starting course',()=>{
 for(const [i,c] of Data.chapters.entries())for(const n of c.nodes){const p=Map.topicPreview(i,n.id);assert(p?.en.length>30,n.id);assert.equal(p.es,undefined,n.id+' has English only');assert(Catalog.COURSES[p.relatedModule],n.id+' course');}
 for(const [chapter,id]of [[0,'__proto__'],[999,'calculus'],[0,'not-a-topic']])assert.equal(Map.topicPreview(chapter,id),null);
 const cartoons=require('../assets/cartoon-map-data.js');
 for(const map of cartoons.maps)for(const n of map.nodes){assert(n.desc.en&&n.desc.es===undefined);assert(Catalog.COURSES[n.module||n.relatedModule],map.id+':'+n.id);}
 // A related foundation is not silently advertised as an advanced course.
 assert.deepEqual(Map.courseCandidates(1,['real']),[]);assert.equal(Map.topicPreview(1,'real').relatedModule,'ad01');
});

// Points along a road's SVG path, 60 to each cubic piece.
function roadPoints(d){
 const n=d.match(/-?\d+(?:\.\d+)?/g).map(Number),p=[],out=[];for(let i=0;i<n.length;i+=2)p.push([n[i],n[i+1]]);
 for(let i=1;i+2<p.length;i+=3){const c=[p[i-1],p[i],p[i+1],p[i+2]];for(let k=0;k<=60;k++){const t=k/60,u=1-t;out.push([0,1].map(a=>u*u*u*c[0][a]+3*u*u*t*c[1][a]+3*u*t*t*c[2][a]+t*t*t*c[3][a]));}}
 return out;
}
// How far a point lies outside a place's box: negative inside, 0 on its edge.
const outside=(place,[x,y])=>Math.max(place.x-place.w/2-x,x-place.x-place.w/2,place.y-place.h/2-y,y-place.y-place.h/2);
test('a road starts and ends on its own places and keeps clear of every other place',()=>{
 const place=(x,y,h=48,w=124)=>({x,y,w,h});
 // Nothing in the way: the familiar S-curve from the middle of the lower place's top to the middle of the upper place's bottom.
 assert.equal(Map.roadPath(place(100,300,48,112),place(100,60,48,112),[],{width:400,height:400}),'M 100 276 C 100 195.36, 100 168.48, 100 84');
 const cases=[
  ['a place straight between the two',place(200,600),place(200,200),[place(200,400)],{width:500,height:800}],
  // As Coordinates, Circles and Reflect & unfold stood in Contest Preparation at 1920 px: side by side with a place between.
  ['side by side with a place between',place(462,367),place(832,305),[place(647,336)],{width:924,height:860}],
  // As Ordinary and Partial differential equations stood in University Maths at 1280 px: the upper place has another right
  // under it, both against the map's right edge, and the lower place has one right above it.
  ['against the right edge',place(696,745,80),place(708,373.5,61),[place(711,453.5,61),place(681,626),place(607,533)],{width:778,height:960}],
 ];
 for(const [name,from,to,others,bounds]of cases){
  const points=roadPoints(Map.roadPath(from,to,others,bounds));
  assert(Math.abs(outside(from,points[0]))<.01,name+': starts on the edge of its lower place');
  assert(Math.abs(outside(to,points.at(-1)))<.01,name+': ends on the edge of its upper place');
  for(const point of points){
   assert(point[0]>=0&&point[0]<=bounds.width&&point[1]>=0&&point[1]<=bounds.height,name+': stays on the map');
   assert(outside(from,point)>=-1&&outside(to,point)>=-1,name+': runs inside neither of its own places');
   for(const other of others)assert(outside(other,point)>=3.9,name+': keeps 4 px clear of every other place, '+point.map(Math.round));
  }
 }
 // A row of places with no way between them: the road still goes from edge to edge, straight across the row.
 const row=[0,1,2,3].map(i=>place(62+i*125,300)),points=roadPoints(Map.roadPath(place(250,450),place(250,150),row,{width:500,height:600}));
 assert(Math.abs(outside(place(250,450),points[0]))<.01&&Math.abs(outside(place(250,150),points.at(-1)))<.01);
 const across=points.filter(([,y])=>y>276&&y<324).map(([x])=>x);
 assert(across.length&&Math.max(...across)-Math.min(...across)<40,'crosses the row instead of running along it');
});

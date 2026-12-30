'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),os=require('node:os');
const SEO=require('../assets/seo-config.js'),release=require('../scripts/build-static-release.cjs'),{buildSEO}=require('../scripts/build-seo.cjs');
const root=path.resolve(__dirname,'..');
test('canonical URLs keep subjects but drop languages, tracking, versions and fragments',()=>{
  for(const lang of ['en','es']){
    const p=SEO.resolve('http://example.test/diagnostics/index.html?module=ab01&v=old&utm_source=mail&lang='+lang+'#question');
    assert.equal(p.canonical,'https://www.quidence.com/diagnostics/?module=ab01');assert.equal(p.locale,'en');
    assert.equal(p.noindex,false);assert.match(p.title,/Linear Algebra/);
    assert.notEqual(p.canonical,SEO.resolve('/diagnostics/?module=ad01&lang='+lang).canonical);
    assert.equal(SEO.resolve('/courses/number-theory?lang='+lang).canonical,SEO.resolve('/courses/number-theory/index.html').canonical);
  }
  for(const route of ['/diagnostics/?module=ac01','/projects/?module=number-theory','/projects/?module=coordinate-geometry','/projects/?module=../../reports/'])assert(SEO.resolve(route).noindex);
  // Number Theory and Coordinate Geometry have understanding checks, but their projects live on the course page.
  const numberTheory=SEO.resolve('/diagnostics/?module=number-theory&lang=es');assert.equal(numberTheory.noindex,false);assert.match(numberTheory.title,/^Number Theory · /);
  const coordinate=SEO.resolve('/diagnostics/?module=coordinate-geometry');assert.equal(coordinate.noindex,false);assert.match(coordinate.title,/^Coordinate Geometry · /);
  // Financial Accounting has field projects and no checks.
  const accounting=SEO.resolve('/projects/?module=accounting');assert.equal(accounting.noindex,false);assert.match(accounting.title,/^Financial Accounting · /);assert(SEO.resolve('/diagnostics/?module=accounting').noindex);assert(SEO.resolve('/foundations/?module=accounting').noindex);
  assert(!SEO.resolve('/foundations/?module=aa01').noindex);assert(!SEO.resolve('/foundations/?module=ac01').noindex);assert.equal(SEO.resolve('/unpublished/'),null);
});
test('all active courses have unique English metadata and no language alternatives',()=>{
  const courses=require('../assets/course-catalog.js').COURSES;
  assert.deepEqual(Object.keys(SEO.COURSES).sort(),Object.keys(courses).sort());
  const titles=new Set();
  for(const [id,c]of Object.entries(courses)){
    const p=SEO.resolve('/'+c.course),spanish=SEO.resolve('/'+c.course+'?lang=es');
    assert.equal(p.pathname,SEO.COURSES[id][0]);assert(p.sitemap);assert(!p.noindex);assert.equal(p.locale,'en');
    assert(!titles.has(p.title));titles.add(p.title);assert(p.description.length>45);
    assert.deepEqual(p.alternates,[]);assert.deepEqual(spanish,p,'a lang parameter changes nothing');
  }
});
test('sitemap includes canonical public entries and excludes workspaces and version parameters',()=>{
  const xml=fs.readFileSync(path.join(root,'sitemap.xml'),'utf8');
  const urls=[...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1].replaceAll('&amp;','&'));
  assert.equal(urls.length,Object.values(SEO.PAGES).filter(p=>p.sitemap).length);assert(urls.includes('https://www.quidence.com/modules/ac01/dist/projects/'));assert.equal(new Set(urls).size,urls.length);
  for(const url of urls){const p=SEO.resolve(url);assert.equal(p.canonical,url);assert(p.sitemap);assert(!p.noindex);assert(!new URL(url).searchParams.has('v'));assert(!new URL(url).searchParams.has('lang'));}
  assert.doesNotMatch(xml,/\/reports\/|\/records\/|\/account\/|\/archive\/|\/qidolab\/|hreflang|xhtml:link/);
  const robots=fs.readFileSync(path.join(root,'robots.txt'),'utf8');assert.match(robots,/Sitemap: https:\/\/www\.quidence\.com\/sitemap\.xml/);
  assert.doesNotMatch(robots,/Disallow: \/(?:reports|records|account|assets)\//);
});
test('the owner guide matches the sitemap and the English-only site',()=>{
  const guide=fs.readFileSync(path.join(root,'SEO_SETUP.md'),'utf8'),listed=[...fs.readFileSync(path.join(root,'sitemap.xml'),'utf8').matchAll(/<loc>([^<]+)/g)].map(m=>m[1]);
  assert.equal(Number(guide.match(/目前 (\d+) 個網址/)[1]),listed.length);
  for(const url of ['/','/handouts/linear-algebra/gram-schmidt/','/handouts/calculus/','/handouts/statistics/','/handouts/linear-algebra/'])assert(guide.includes('`'+SEO.ORIGIN+url+'`')&&listed.includes(SEO.ORIGIN+url),url);
  assert.doesNotMatch(guide,/hreflang|西語|\?lang=en/);
});
test('private noindex survives without JavaScript and valid activities have no initial blocking rule',()=>{
  for(const route of ['account','records','reports']){
    const html=fs.readFileSync(path.join(root,route,'index.html'),'utf8');assert.match(html,/<meta name="robots" content="noindex, follow">/);assert(SEO.resolve('/'+route+'/').noindex);
  }
  for(const route of ['foundations','diagnostics','projects'])assert.doesNotMatch(fs.readFileSync(path.join(root,route,'index.html'),'utf8'),/<meta[^>]+name="robots"[^>]+noindex/);
  for(const file of release.files().filter(f=>f.endsWith('.html'))){
    const html=fs.readFileSync(path.join(root,file),'utf8');
    assert.equal([...html.matchAll(/src="[^"]*\/seo\.js\?/g)].length,1,file);assert.equal([...html.matchAll(/src="[^"]*\/seo-config\.js\?/g)].length,1,file);
    // Pages with one address name it in the HTML. The address of an activity depends on ?module=, so only seo.js can name it.
    const page=SEO.resolve('/'+file.replace(/index\.html$/,'')),links=[...html.matchAll(/<link[^>]+rel="canonical"[^>]*href="([^"]*)"/g)].map(m=>m[1]);
    assert.deepEqual(links,SEO.PAGES[page.pathname]&&!page.noindex?[page.canonical]:[],file);
  }
  assert.equal(buildSEO(true).changed,0);
});
test('release includes SEO files and noindex headers, without exposing backend or student exports',t=>{
  const parent=fs.mkdtempSync(path.join(os.tmpdir(),'quidence-seo-'));t.after(()=>fs.rmSync(parent,{recursive:true,force:true}));
  const output=path.join(parent,'public');
  require('node:child_process').execFileSync(process.execPath,[path.join(root,'scripts/build-static-release.cjs'),output],{cwd:root});
  for(const name of ['robots.txt','sitemap.xml','assets/seo.js','assets/seo-config.js'])assert.equal(fs.readFileSync(path.join(output,name),'utf8'),fs.readFileSync(path.join(root,name),'utf8'));
  assert(!fs.existsSync(path.join(output,'backend')));assert(!fs.existsSync(path.join(output,'review')));
  assert.match(fs.readFileSync(path.join(output,'_headers'),'utf8'),/\/reports\/\*\n  X-Robots-Tag: noindex, follow/);
});
test('local server serves sitemap and robots with correct types and keeps source files unavailable',async t=>{
  const server=require('../backend/server.cjs').createServer();await new Promise(r=>server.listen(0,'127.0.0.1',r));t.after(()=>new Promise(r=>server.close(r)));
  const base='http://127.0.0.1:'+server.address().port;
  for(const [file,type]of [['robots.txt','text/plain'],['sitemap.xml','application/xml']])for(const method of ['GET','HEAD']){
    const response=await fetch(base+'/'+file,{method});assert.equal(response.status,200);assert(response.headers.get('content-type').startsWith(type));if(method==='GET')assert.equal(await response.text(),fs.readFileSync(path.join(root,file),'utf8'));
  }
  for(const route of ['/README.md','/review/source-ledger.json','/content/number-theory/source-v2.md'])assert.equal((await fetch(base+route)).status,404);
});
test('metadata is written once in English without changing navigation, student storage or body',()=>{
  const vm=require('node:vm'),children=[],listeners=new Map();
  function node(tag){return{tag,attributes:{},textContent:'',parentNode:null,getAttribute(name){return this.attributes[name]??null;},setAttribute(name,value){this.attributes[name]=value;},remove(){children.splice(children.indexOf(this),1);this.parentNode=null;}};}
  const head={appendChild(n){children.push(n);n.parentNode=head;},querySelectorAll(selector){
    const tag=selector.match(/^\w+/)[0],conditions=[...selector.matchAll(/\[([^=\]]+)(?:="([^"]*)")?\]/g)];
    return children.filter(n=>n.tag===tag&&conditions.every(([,key,value])=>value===undefined?n.getAttribute(key)!==null:n.getAttribute(key)===value));
  }};
  const title=node('title');title.textContent='Old title';head.appendChild(title);
  for(let i=0;i<2;i++){const duplicate=node('link');duplicate.setAttribute('rel','canonical');duplicate.setAttribute('href','https://old.example/');head.appendChild(duplicate);}
  const document={head,readyState:'loading',createElement:node,addEventListener(name,fn){listeners.set(name,fn);}};
  Object.defineProperty(document,'body',{get(){throw Error('Student workspace must not be inspected');}});
  const location=Object.freeze({href:'http://preview.test/courses/number-theory/?lang=es&v=old'});
  const window={document,location,QuidenceSEOConfig:SEO,QuidenceI18n:{locale:'en'},fetch(){throw Error('SEO must not send requests');}};
  Object.defineProperty(window,'localStorage',{get(){throw Error('SEO must not inspect or write student records');}});
  vm.runInNewContext(fs.readFileSync(path.join(root,'assets/seo.js'),'utf8'),{window});listeners.get('DOMContentLoaded')();
  assert.equal(head.querySelectorAll('link[rel="canonical"]').length,1);
  assert.equal(title.textContent,'Number Theory · Quidence');
  // The page does not wait for language changes, and a lang parameter changes nothing.
  assert.equal(listeners.has('quidence:language'),false);
  assert.equal(head.querySelectorAll('link[rel="canonical"]')[0].getAttribute('href'),'https://www.quidence.com/courses/number-theory/');
  assert.equal(head.querySelectorAll('meta[name="robots"]')[0].getAttribute('content'),'index, follow');
  assert.equal(head.querySelectorAll('link[rel="alternate"][hreflang]').length,0);
  assert.equal(head.querySelectorAll('meta[property="og:locale"]')[0].getAttribute('content'),'en_US');
  assert.equal(location.href,'http://preview.test/courses/number-theory/?lang=es&v=old');
});

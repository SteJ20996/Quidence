'use strict';
// The site as Cloudflare serves it, for tests: the built public files with their headers, and the course-code Worker in
// front of the addresses that wrangler.jsonc gives it. start(env) takes the secrets, and env can be changed while it runs.
const http=require('node:http'),fs=require('node:fs'),path=require('node:path'),os=require('node:os'),{pathToFileURL}=require('node:url');
const root=path.resolve(__dirname,'..'),{build}=require('./build-static-release.cjs');
const TYPES={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.mjs':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json; charset=utf-8','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp','.woff2':'font/woff2','.pdf':'application/pdf','.txt':'text/plain; charset=utf-8','.xml':'application/xml; charset=utf-8'};
async function start(env={}){
 const out=fs.mkdtempSync(path.join(os.tmpdir(),'quidence-site-')),pages=path.join(out,'public');build(pages,path.join(out,'worker'));
 const worker=(await import(pathToFileURL(path.join(out,'worker/index.js')))).default;
 const first=JSON.parse(fs.readFileSync(path.join(root,'wrangler.jsonc'),'utf8').replace(/^\s*\/\/.*$/gm,'')).assets.run_worker_first;
 const headers=fs.readFileSync(path.join(pages,'_headers'),'utf8').split(/\n(?=\S)/)[0].split('\n').slice(1).map(l=>l.trim()).filter(Boolean).map(l=>[l.slice(0,l.indexOf(':')),l.slice(l.indexOf(':')+1).trim()]);
 const assets={fetch:async request=>{
  let file=path.join(pages,path.normalize(decodeURIComponent(new URL(request.url).pathname)));if(file.startsWith(pages)&&fs.existsSync(file)&&fs.statSync(file).isDirectory())file=path.join(file,'index.html');
  return file.startsWith(pages)&&fs.existsSync(file)?new Response(fs.readFileSync(file),{headers:[...headers,['Content-Type',TYPES[path.extname(file)]||'application/octet-stream']]}):new Response('Not found',{status:404,headers});}};
 const server=http.createServer(async(req,res)=>{
  try{
   const chunks=[];for await(const c of req)chunks.push(c);
   const url='http://'+req.headers.host+req.url,request=new Request(url,{method:req.method,headers:Object.entries(req.headers).filter(([k])=>k!=='connection').map(([k,v])=>[k,String(v)]),...(chunks.length?{body:Buffer.concat(chunks)}:{})});
   const answer=first.includes(new URL(url).pathname)?await worker.fetch(request,{ASSETS:assets,...env}):await assets.fetch(request);
   res.writeHead(answer.status,Object.fromEntries(answer.headers));res.end(Buffer.from(await answer.arrayBuffer()));
  }catch(e){res.writeHead(500);res.end(String(e));}
 });
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 // localhost, not 127.0.0.1: browsers accept the Secure cookie there without https.
 return{origin:'http://localhost:'+server.address().port,env,close:async()=>{server.closeAllConnections();await new Promise(r=>server.close(r));fs.rmSync(out,{recursive:true,force:true});}};
}
module.exports={start};

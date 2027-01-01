// The part of the site that answers for course codes. Everything else is served as plain files, without this script.
//
// A course has one code, kept as a secret in Cloudflare (see DEPLOYMENT.zh-TW.md). Its content files exist twice: the
// public files hold a sample, and the full text is part of this script only. A browser that has entered the code gets
// the full text at the same address. A course without a code in Cloudflare is open to everyone, except on preview
// addresses: they are public and do not receive the codes, so wrangler.jsonc tells them to serve samples only.
const YEARLY=400*24*60*60; // the longest time a browser keeps a cookie; renewed each time the course is opened
const bytes=text=>new TextEncoder().encode(text);
const hex=buffer=>[...new Uint8Array(buffer)].map(b=>b.toString(16).padStart(2,'0')).join('');
const digest=async text=>hex(await crypto.subtle.digest('SHA-256',bytes(text)));
// Spaces, hyphens and small letters make no difference when a code is typed.
export const plain=code=>String(code??'').toUpperCase().replace(/[^A-Z0-9]/g,'');
// A short code could be guessed, so it never opens anything.
export const SHORTEST=10;
// One secret may hold several codes with a space or a comma between them, such as one for a class and one for a shop.
export const codesIn=secret=>String(secret??'').split(/[\s,;]+/).map(plain).filter(Boolean);
const cookieName=course=>'quidence_course_'+course.replace(/-/g,'_');
function cookie(request,name){
 for(const part of (request.headers.get('Cookie')||'').split(';')){const at=part.indexOf('=');if(at>0&&part.slice(0,at).trim()===name)return part.slice(at+1).trim();}
 return '';
}
// The cookie says only that this course was opened, signed so that it cannot be made up. It names no person.
async function pass(key,course){
 const signer=await crypto.subtle.importKey('raw',bytes(key),{name:'HMAC',hash:'SHA-256'},false,['sign']);
 return hex(await crypto.subtle.sign('HMAC',signer,bytes('course:'+course)));
}
const setCookie=(course,value)=>`${cookieName(course)}=${value}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${YEARLY}`;
const json=(status,body,headers={})=>new Response(JSON.stringify(body),{status,headers:{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff',...headers}});

// courses: {id:{title,href,secret}}; files: {path:{course,type,etag,body}}
export function createHandler({courses,files}){
 const locked=(env,course)=>!!env.COURSE_SAMPLES_ONLY||!!String(env[courses[course].secret]??'').trim();
 async function opened(request,env,course){
  const key=String(env.COURSE_CODE_KEY??'');if(!key)return '';
  const given=cookie(request,cookieName(course)),wanted=await pass(key,course);
  return given&&await digest(given)===await digest(wanted)?wanted:'';
 }
 async function enter(request,env){
  if(request.method!=='POST')return json(405,{error:'method'},{Allow:'POST'});
  if(request.headers.get('Origin')!==new URL(request.url).origin||!/^application\/json\b/.test(request.headers.get('Content-Type')||''))return json(403,{error:'origin'});
  if(Number(request.headers.get('Content-Length')||0)>1000)return json(413,{error:'size'});
  let typed='';try{typed=plain(JSON.parse((await request.text()).slice(0,1000))?.code);}catch{return json(400,{error:'request'});}
  if(!String(env.COURSE_CODE_KEY??''))return json(503,{error:'setup'});
  if(typed.length<SHORTEST)return json(403,{error:'code'});
  const mine=await digest(typed);let found='';
  for(const id of Object.keys(courses))for(const code of codesIn(env[courses[id].secret]))if(code.length>=SHORTEST&&await digest(code)===mine)found=found||id;
  if(!found)return json(403,{error:'code'});
  return json(200,{course:found,title:courses[found].title,href:courses[found].href},{'Set-Cookie':setCookie(found,await pass(env.COURSE_CODE_KEY,found))});
 }
 // Never stored by a shared cache, and checked again on each visit: the same address holds the sample or the full text.
 const PRIVATE={'Cache-Control':'private, no-cache','Vary':'Cookie','X-Content-Type-Options':'nosniff'};
 async function content(request,env,file){
  const isLocked=locked(env,file.course),value=isLocked?await opened(request,env,file.course):'';
  if(isLocked&&!value){const sample=await env.ASSETS.fetch(request),answer=new Response(sample.body,sample);for(const[k,v]of Object.entries(PRIVATE))answer.headers.set(k,v);return answer;}
  const headers={...PRIVATE,ETag:file.etag,...(value?{'Set-Cookie':setCookie(file.course,value)}:{})};
  if((request.headers.get('If-None-Match')||'').split(',').some(tag=>tag.trim().replace(/^W\//,'')===file.etag))return new Response(null,{status:304,headers});
  return new Response(request.method==='HEAD'?null:file.body,{status:200,headers:{...headers,'Content-Type':file.type}});
 }
 return{async fetch(request,env){
  const{pathname}=new URL(request.url);
  if(pathname==='/api/course-code')try{return await enter(request,env);}catch{return json(503,{error:'later'});}
  if(Object.hasOwn(files,pathname)&&['GET','HEAD'].includes(request.method))return content(request,env,files[pathname]);
  return env.ASSETS.fetch(request);
 }};
}

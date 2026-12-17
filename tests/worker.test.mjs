import worker from '../ai/worker.mjs';
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const origin = 'https://gethushpaste.com';
const idea={lang:'ru',idea:'План подготовки к экзамену',task:'ideas'};
const choices=['Календарь','Самопроверка','Конспекты'].map(title=>({title,detail:'Подготовьте '+title}));
function request(data=idea,source=origin){
  const body=JSON.stringify(data);
  return new Request('https://test.invalid/v1/prompt',{method:'POST',headers:{origin:source,'content-type':'application/json','content-length':String(Buffer.byteLength(body))},body});
}
function env(output,success=true){
  return {LIMIT:{limit:async()=>({success})},AI:{run:async(model,params)=>{
    assert.equal(model,'@cf/google/gemma-4-26b-a4b-it');
    assert.match(params.messages[0].content,/Russian/);
    assert.doesNotMatch(params.messages[1].content,/UNRELATED/);
    return {choices:[{message:{content:output},finish_reason:'stop'}]};
  }}};
}
test('model output is validated and unrelated inputs stay out',async()=>{
  const res=await worker.fetch(request({...idea,other:'UNRELATED'}),env(JSON.stringify({choices,question:'Когда экзамен?'})));
  assert.deepEqual(await res.json(),{choices,question:'Когда экзамен?'});
  assert.equal(res.headers.get('cache-control'),'no-store');
});
test('rejects malformed or repeated choices and rate-limited requests',async()=>{
  for(const result of ['bad',JSON.stringify({choices:[choices[0],choices[0],choices[0]]})])
    assert.equal((await worker.fetch(request(),env(result))).status,503);
  assert.equal((await worker.fetch(request(),env('bad',false))).status,429);
  assert.equal((await worker.fetch(request(idea,'https://other.invalid'),{})).status,403);
  assert.equal((await worker.fetch(request({...idea,idea:' ' }),{})).status,400);
});
test('model can return a final prompt',async()=>{
  const r=await worker.fetch(request({...idea,...choices[0],task:'draft',length:'short',notes:'7 дней'}),env('Сформируйте план.'));
  assert.deepEqual(await r.json(),{prompt:'Сформируйте план.'});
});
function studio(){
 const read=f=>readFileSync(new URL('../prompt/'+f,import.meta.url),'utf8');
 class Field{
  textContent='';value='';hidden=false;options=[{},{}]; handlers={};
  addEventListener(type,fn,capture=false){
    const list=this.handlers[type]??=[];
    if(capture)list.unshift(fn);else list.push(fn);
  }
  fire(type='click'){let stopped=false; for(const fn of this.handlers[type]??[])if(!stopped)fn({stopImmediatePropagation(){stopped=true;}});}
  setAttribute(){} replaceChildren(){} append(){} scrollIntoView(){} focus(){}
 }
 const fields=Object.fromEntries([...read('index.html').matchAll(/ id="([^"]+)"/g)].map(m=>[m[1],new Field()]));
 const requests=[];
 const ctx=vm.createContext({URLSearchParams,AbortController,setTimeout,clearTimeout,location:{search:'?lang=ru'},
 document:{documentElement:{},getElementById:id=>fields[id],createElement:()=>new Field(),querySelectorAll:()=>[],querySelector:q=>q.startsWith('meta')?{content:'https://test.invalid/v1/prompt'}:{value:'1'}},
 fetch:async(_,options)=>{
   const body=JSON.parse(options.body);requests.push(body);
   return worker.fetch(request(body),env(body.idea==='limit'?'':body.task==='ideas'?JSON.stringify({choices}):'Составьте план на неделю',body.idea!=='limit'));
 }});
 for(const file of ['studio.js','cloud.js'])vm.runInContext(read(file),ctx);
 return {fields,requests};
}
const tick=()=>new Promise(resolve=>setImmediate(resolve));
test('local by default, only sends on explicit actions, falls back after quota error',async()=>{
 const {fields:f,requests}=studio();
 f.idea.value=idea.idea;f.options.fire();f.build.fire();assert.equal(requests.length,0);
 f.cloudMode.onclick();assert.equal(requests.length,0);f.options.fire();await tick();
 assert.deepEqual(requests[0],idea);
 f.notes.value='7 дней';f.build.fire();await tick();
 assert.equal(requests[1].title,'Самопроверка');assert.equal(requests[1].notes,'7 дней');
 assert.equal(f.output.value,'Составьте план на неделю');
 f.idea.value='limit'; f.idea.fire('input');f.options.fire();await tick();
 assert.match(f.error.textContent,/минуту/);
 f.localMode.onclick();f.options.fire();f.build.fire();
 assert.match(f.output.value,/Задача: limit/);assert.equal(requests.length,3);
});
test('late response cannot overwrite a newer idea',async()=>{
 const {fields:f}=studio();f.cloudMode.onclick();f.idea.value=idea.idea;f.options.fire();
 f.idea.value='other';f.idea.fire('input');await tick();assert.equal(f.steps.hidden,true);
});

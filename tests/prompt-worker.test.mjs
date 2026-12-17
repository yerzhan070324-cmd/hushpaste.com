import {test} from 'node:test';
import assert from 'node:assert/strict';
import worker from '../worker/index.mjs';
const base='https://prompt.example.test';
const request=(op,payload,origin=base)=>new Request(base+'/api/prompt/'+op,{method:'POST',headers:{Origin:origin,'Content-Type':'application/json'},body:JSON.stringify(payload)});
const idea={idea:'Улучши главную страницу моего сайта',lang:'ru'};
const validOptions=[{title:'Проверка',detail:'Найти барьеры.'},{title:'Первый экран',detail:'Уточнить пользу.'},{title:'Тест спроса',detail:'Проверить платную функцию.'}];
let setup=(response,limited=false)=>{
 const calls=[];
 const env={AI_GATEWAY_ID:'test',PROMPT_LIMITER:{limit:async()=>({success:!limited})},AI:{run:async(...args)=>(calls.push(args),{response})}};
 return {env,calls};
};
test('options validate and return three different choices',async()=>{
 const {env,calls}=setup(JSON.stringify({options:validOptions}));const r=await worker.fetch(request('options',idea),env);
 assert.equal(r.status,200);assert.deepEqual(await r.json(),{options:validOptions});
 assert.match(calls[0][1].messages[0].content,/Russian/);
 assert.equal(calls[0][2].gateway.skipCache,true);
 assert.equal(r.headers.get('cache-control'),'no-store');
});
test('full prompt respects a selected choice, notes and requested length',async()=>{
 const {env,calls}=setup('Проверь первый экран и не меняй цвета.');
 const selected={...idea,choice:validOptions[1],notes:'Не меняй цвета',length:'detailed'};
 const r=await worker.fetch(request('build',selected),env);
 assert.equal(r.status,200);assert.equal((await r.json()).prompt,'Проверь первый экран и не меняй цвета.');
 assert.deepEqual(JSON.parse(calls[0][1].messages[1].content),{idea:idea.idea,choice:validOptions[1],notes:'Не меняй цвета',length:'detailed'});
 assert.equal(calls[0][1].max_tokens,2400);
});
test('requests without configured gateway, from another origin, or over limits do not invoke AI',async()=>{
 const {env,calls}=setup('',true);
 assert.equal((await worker.fetch(request('options',idea),{})).status,503);
 assert.equal((await worker.fetch(request('options',idea,'https://other.example'),env)).status,403);
 assert.equal((await worker.fetch(request('options',{...idea,idea:'x'.repeat(30000)}),env)).status,400);
 assert.equal((await worker.fetch(request('options',idea),env)).status,429);
 assert.equal(calls.length,0);
});
test('invalid model output is not presented as a successful result',async()=>{
 const {env}=setup({options:[validOptions[0],validOptions[0],validOptions[0]]});
 assert.equal((await worker.fetch(request('options',idea),env)).status,502);
});

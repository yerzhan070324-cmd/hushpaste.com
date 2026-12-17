import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const read = name => readFileSync(new URL('../'+name,import.meta.url),'utf8');
const html = read('prompt/index.html'), script = read('prompt/studio.js');
class Element {
  value=''; children=[]; listeners={}; hidden=false; options=[{},{}];
  addEventListener(n,f){this.listeners[n]=f;}
  append(...nodes){this.children.push(...nodes);}
  replaceChildren(){this.children=[];}
  scrollIntoView(){}
  setAttribute(){}
  focus(){}
  select(){}
}
test('each homepage exposes the local prompt studio with an explicit language',()=>{
  for(const [name,lang] of [['index.html','en'],['ru/index.html','ru'],['tr/index.html','tr'],['kk/index.html','kk']]){
    assert.ok(read(name).includes('class="studio-entry" href="/prompt/?lang='+lang+'"'));
  }
  assert.match(html,/connect-src 'none'/);
});
for(const lang of ['en','ru','tr','kk'])test(lang+': personal idea, choice, custom details, length, copy and stale result',async()=>{
  const ids=Object.fromEntries([...html.matchAll(/id="([^"]+)"/g)].map(m=>[m[1],new Element()]));
  const selected={value:'1'};
  let clipboard;
  vm.runInNewContext(script,{
    document:{documentElement:{},querySelectorAll:()=>[],getElementById:id=>ids[id],createElement:()=>new Element(),querySelector:()=>selected},
    navigator:{clipboard:{writeText:async s=>{clipboard=s;}}},
    URLSearchParams,location:{search:'?lang='+lang},fetch:()=>assert.fail('Studio must not send input')
  });
  ids.idea.value='Улучши мой сайт';
  ids.options.listeners.click();
  assert.equal(ids.choices.children.length,3);
  ids.notes.value='Do not change the colors.';
  ids.length.value='short';
  ids.build.listeners.click();
  const short=ids.output.value;
  assert.ok(short.includes(ids.idea.value));
  assert.ok(short.includes(ids.notes.value));
  assert.ok(short.includes(ids.choices.children[1].children[1].textContent));
  ids.length.value='detailed';
  ids.length.listeners.input();
  assert.equal(ids.result.hidden,true);
  ids.build.listeners.click();
  assert.ok(ids.output.value.length>short.length);
  await ids.copy.listeners.click();
  assert.equal(clipboard,ids.output.value);
  ids.idea.listeners.input();
  assert.equal(ids.result.hidden,true);
  ids.sample.listeners.click();
  assert.equal(ids.choices.children.length,3);
});

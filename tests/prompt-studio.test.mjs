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



test('Prompt Studio keeps drafts in the page', () => {
  assert.match(html, /connect-src 'none'/);
  assert.doesNotMatch(script, /\b(fetch|localStorage|sessionStorage|XMLHttpRequest|sendBeacon|innerHTML)\b/);
  assert.match(html, /href="studio\.css"|href="\.\/studio\.css"/);
  assert.match(html, /src="studio\.js(?:\?v=[a-f0-9]{8})?"/);
});

for (const lang of ['en', 'ru', 'tr', 'kk']) {
  test(lang + ' entry precedes editor and offers three choices', () => {
    const page = read((lang === 'en' ? '' : lang + '/') + 'index.html');
    const href = '/prompt/?lang=' + lang;
    assert.equal(page.split('href="' + href + '"').length - 1, 3);
    assert.match(page.split('<section id="demo"')[0], /<a class="studio-entry"/);
    const el = () => ({value:'', options:[{},{}], children:[],setAttribute(){},addEventListener(k, fn){this[k]=fn;},replaceChildren(){this.children=[];}, append(...items){this.children.push(...items);},scrollIntoView(){}});
    const nodes = Object.fromEntries(Array.from(html.matchAll(/ id="([^"]+)"/g), m=>[m[1],el()]));
    const document = {documentElement:{},getElementById:id=>nodes[id],querySelectorAll:()=>[],createElement:el,querySelector:()=>({value:1})};
    vm.runInNewContext(script,{document,URLSearchParams,location:{search:'?lang='+lang}});
    assert.equal(document.documentElement.lang,lang);
    nodes.idea.value='Plan a trip';
    nodes.options.click();
    assert.equal(nodes.choices.children.length,3);
    nodes.notes.value='Two adults';
    nodes.build.click();
    assert.ok(nodes.output.value.includes(nodes.notes.value));
    assert.ok(nodes.output.value.includes(nodes.idea.value));
    nodes.idea.input();
    assert.equal(nodes.output.value,'');
    nodes.sample.click();
    nodes.build.click();
    assert.ok(nodes.output.value.includes(nodes.idea.value));
  });
}


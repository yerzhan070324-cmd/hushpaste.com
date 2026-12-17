'use strict';
const $ = id => document.getElementById(id);
const query = new URLSearchParams(location.search);
const lang = ['ru','tr','en'].includes(query.get('lang')) ? query.get('lang') : 'en';
document.documentElement.lang = lang;
const strings = {
 en: ['From idea to prompt','Get three approaches, choose one, add your requirements, and copy the finished prompt into any AI chat.','1. Your idea','Example: improve the home page of my site','AI mode sends these entries as-is to Cloudflare Workers AI. This is separate from Hushpaste’s masking tool. Don’t enter secrets.','Get 3 approaches','Try a sample','2. Pick an approach','Add your requirements (optional)','Prompt length','Short','Detailed','Build the full prompt','3. Your prompt','Copy prompt','Working…','AI isn’t connected or is temporarily unavailable. Try the sample to see the flow.','Enter your idea first.','Sample only. No AI call was made.','Copied.','Select the prompt and copy it manually.'],
 ru: ['Из идеи в промпт','Получишь три подхода. Выбери один, добавь пожелания и скопируй готовый промпт в любой ИИ-чат.','1. Твоя идея','Например: улучши главную страницу моего сайта','В режиме ИИ этот текст без маскировки отправляется в Cloudflare Workers AI. Это отдельный инструмент. Не вводи пароли или ключи.','Получить 3 варианта','Попробовать пример','2. Выбери подход','Добавь свои пожелания (необязательно)','Длина промпта','Короткий','Подробный','Собрать полный промпт','3. Твой промпт','Скопировать','Генерирую…','ИИ не подключён или временно недоступен. Чтобы увидеть, как это работает, открой пример.','Сначала напиши идею.','Это пример. Запрос к ИИ не отправлялся.','Скопировано.','Выдели промпт и скопируй его вручную.'],
 tr: ['Fikirden isteme','Üç yaklaşım al. Birini seç, isteklerini ekle, hazır istemi istediğin sohbete kopyala.','1. Fikrin','Örnek: sitemin ana sayfasını iyileştir','Yapay zekâ modu bu alanları maskelemeden Cloudflare Workers AI’a gönderir. Bu, maskeleme aracından ayrıdır. Gizli bilgi yazma.','3 yaklaşım al','Örnek dene','2. Bir yaklaşım seç','İsteklerini ekle (isteğe bağlı)','İstem uzunluğu','Kısa','Ayrıntılı','Tam istemi oluştur','3. İstemin','İstemi kopyala','Oluşturuluyor…','Yapay zekâ bağlı değil veya geçici olarak kullanılamıyor. Örneği deneyebilirsin.','Önce fikrini yaz.','Bu bir örnek. Yapay zekâya istek gönderilmedi.','Kopyalandı.','İstemi seç ve elle kopyala.']
}[lang];
const labels=['title','intro','idea-label',null,'privacy','options','sample','choose','notes-label','length-label',null,null,'build','result-label','copy'];
labels.forEach((id,i)=>{if(id) $(id).textContent=strings[i];});
$('idea-access').textContent=strings[2];$('pick-label').textContent=strings[7];$('idea').placeholder=strings[3];
$('length').options[0].textContent=strings[10];$('length').options[1].textContent=strings[11];
$('home').href=lang==='en'?'/':'/'+lang+'/';
const samples = {
 en: ['Improve the home page of my site',['Audit first','Find where visitors hesitate or get confused.'],['Rewrite the hero','Make the first screen explain the product clearly.'],['Test one paid feature','Plan a small experiment before building it.']],
 ru: ['Улучши главную страницу моего сайта',['Проверить сайт','Понять, где посетители теряются и почему.'],['Переделать первый экран','Объяснить пользу продукта с первого взгляда.'],['Проверить платную фишку','Придумать небольшой тест спроса до разработки.']],
 tr: ['Sitemin ana sayfasını iyileştir',['Siteyi incele','Ziyaretçilerin nerede takıldığını bul.'],['İlk ekranı düzenle','Ürünün faydasını ilk bakışta anlat.'],['Ücretli özelliği test et','Geliştirmeden önce talebi ölç.']]
}[lang];
let state=null, busy=false, revision=0;
const tell=index=>$('status').textContent=strings[index]||'';
function clear(){revision++;state=null;$('steps').hidden=true;$('result').hidden=true;$('choices').replaceChildren();$('output').value='';}
function setBusy(v){busy=v;for(const id of ['options','sample','build']) $(id).disabled=v;}
function draw(idea, choices, sample){
 state={idea,choices,sample};$('choices').replaceChildren();
 choices.forEach(({title,detail},i)=>{
  const label=document.createElement('label'), input=document.createElement('input'), name=document.createElement('span'), more=document.createElement('small');
  label.className='choice';input.type='radio';input.name='approach';input.value=i; input.checked=i===0;
  name.textContent=title;more.textContent=detail;name.append(more);label.append(input,name);$('choices').append(label);
 });
 $('notes').value='';$('steps').hidden=false;$('result').hidden=true;
 $('steps').scrollIntoView({block:'nearest'});
}
async function request(op,data){
 const response=await fetch('/api/prompt/'+op,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...data,lang}),signal:AbortSignal.timeout(55000)});
 if(!response.ok)throw Error('Unavailable');
 return response.json();
}
$('idea').addEventListener('input',()=>{clear();tell(-1);});
for(const id of ['choices','notes','length']) $(id).addEventListener('input',()=>{revision++;$('result').hidden=true;$('output').value='';tell(-1);});
$('options').addEventListener('click',async()=>{
 if(busy)return;
 const idea=$('idea').value.trim();
 if(!idea){tell(17);$('idea').focus();return;}
 clear(); const v=revision; setBusy(true);tell(15);
 try{
  const {options}=await request('options',{idea});
  if(!Array.isArray(options)||options.length!==3||!options.every(o=>typeof o.title==='string'&&typeof o.detail==='string'))throw Error('Invalid');
  if(v===revision){draw(idea,options,false);tell(-1);}
 }catch{if(v===revision)tell(16);}finally{setBusy(false);}
});
$('sample').addEventListener('click',()=>{
 clear();$('idea').value=samples[0];draw(samples[0],samples.slice(1).map(([title,detail])=>({title,detail})),true);tell(18);
});
$('build').addEventListener('click',async()=>{
 if(!state||busy)return;
 const index=Number(document.querySelector('input[name="approach"]:checked').value);
 const choice=state.choices[index],notes=$('notes').value.trim(),length=$('length').value;
 const v=revision;
 setBusy(true);tell(state.sample?18:15);$('result').hidden=true;
 try{
  let prompt;
  if(state.sample){
   const instructions={ru:['Задача','Подход','Пожелания','Формат ответа: кратко, с конкретными шагами.','Формат ответа: оцени исходную страницу, предложи три приоритета, приведи конкретный пример и объясни, как проверить результат. Не придумывай отсутствующие данные.'],en:['Task','Approach','Requirements','Keep the answer concise and practical.','Assess the current page, list three priorities, give a concrete example, and explain how to measure the result. Don’t invent missing facts.'],tr:['Görev','Yaklaşım','İstekler','Kısa ve uygulanabilir bir yanıt ver.','Sayfayı değerlendir, üç öncelik belirt, somut bir örnek ver ve sonucu nasıl ölçeceğini açıkla. Eksik bilgileri uydurma.']}[lang];
   prompt=[instructions[0]+': '+state.idea,instructions[1]+': '+choice.title+'. '+choice.detail,notes&&instructions[2]+': '+notes,instructions[length==='short'?3:4]].filter(Boolean).join('\n\n');
  }else ({prompt}=await request('build',{idea:state.idea,choice,notes,length}));
  if(typeof prompt!=='string'||!prompt.trim())throw Error('Invalid');
  if(v===revision){$('output').value=prompt;$('result').hidden=false;$('result').scrollIntoView({block:'nearest'});tell(state.sample?18:-1);}
 }catch{if(v===revision)tell(16);}finally{setBusy(false);}
});
$('copy').addEventListener('click',async()=>{
 try{await navigator.clipboard.writeText($('output').value);tell(19);}
 catch{$('output').focus();$('output').select();tell(20);}
});

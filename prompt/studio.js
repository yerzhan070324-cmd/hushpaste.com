'use strict';
const $ = id => document.getElementById(id);
const query = new URLSearchParams(location.search);
const lang = ['ru','tr','en'].includes(query.get('lang')) ? query.get('lang') : 'en';
document.documentElement.lang = lang;
const strings = {
 en: ['From idea to prompt','Get three approaches, choose one, add your requirements, and copy the finished prompt into any AI chat.','1. Your idea','Example: improve the home page of my site','This builder uses templates, not an AI model. Nothing you type leaves this page until you copy it into a chat.','Show 3 approaches','Try a sample','2. Pick an approach','Add your requirements (optional)','Prompt length','Short','Detailed','Build the full prompt','3. Your prompt','Copy prompt','','','Enter your idea first.','Sample idea and approaches.','Copied.','Select the prompt and copy it manually.'],
 ru: ['Из идеи в промпт','Получишь три подхода. Выбери один, добавь пожелания и скопируй готовый промпт в любой ИИ-чат.','1. Твоя идея','Например: улучши главную страницу моего сайта','Промпт собирается по шаблону, без ИИ и без отправки текста. Этот раздел не маскирует данные.','Показать 3 подхода','Попробовать пример','2. Выбери подход','Добавь свои пожелания (необязательно)','Длина промпта','Короткий','Подробный','Собрать полный промпт','3. Твой промпт','Скопировать','','','Сначала напиши идею.','Пример идеи и подходов.','Скопировано.','Выдели промпт и скопируй его вручную.'],
 tr: ['Fikirden isteme','Üç yaklaşım al. Birini seç, isteklerini ekle, hazır istemi istediğin sohbete kopyala.','1. Fikrin','Örnek: sitemin ana sayfasını iyileştir','Bu araç yapay zekâ kullanmadan yerel şablonlarla çalışır. Yazdıkların gönderilmez veya maskelenmez.','3 yaklaşım göster','Örnek dene','2. Bir yaklaşım seç','İsteklerini ekle (isteğe bağlı)','İstem uzunluğu','Kısa','Ayrıntılı','Tam istemi oluştur','3. İstemin','İstemi kopyala','','','Önce fikrini yaz.','Örnek fikir ve yaklaşımlar.','Kopyalandı.','İstemi seç ve elle kopyala.']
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
const approaches = {
 en:[['Get a usable result','Produce a concrete first draft or deliverable I can use.'],['Make a plan','Break the task into ordered steps with priorities and ways to check progress.'],['Compare approaches','Offer three distinct ways to tackle the task, explain the trade-offs, and recommend one.']],
 ru:[['Получить готовый результат','Сделай первый рабочий вариант, который я смогу сразу использовать.'],['Составить план','Разбей задачу на шаги, расставь приоритеты и объясни, как проверить прогресс.'],['Сравнить подходы','Дай три разных способа решить задачу, объясни плюсы и минусы и посоветуй один.']],
 tr:[['Hazır bir sonuç al','Hemen kullanabileceğim bir ilk taslak veya çıktı üret.'],['Plan yap','Görevi sıralı adımlara böl, öncelikleri ve kontrol noktalarını belirt.'],['Yaklaşımları karşılaştır','Üç yol sun, artı ve eksilerini açıkla ve birini öner.']]
}[lang];
let state=null;
const tell=index=>$('status').textContent=strings[index]||'';
function clear(){state=null;$('steps').hidden=true;$('result').hidden=true;$('choices').replaceChildren();$('output').value='';}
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
$('idea').addEventListener('input',()=>{clear();tell(-1);});
for(const id of ['choices','notes','length']) $(id).addEventListener('input',()=>{$('result').hidden=true;$('output').value='';tell(-1);});
$('options').addEventListener('click',()=>{
 const idea=$('idea').value.trim();
 if(!idea){tell(17);$('idea').focus();return;}
 clear();
 draw(idea,approaches.map(([title,detail])=>({title,detail})),false);tell(-1);
});
$('sample').addEventListener('click',()=>{
 clear();$('idea').value=samples[0];draw(samples[0],samples.slice(1).map(([title,detail])=>({title,detail})),true);tell(18);
});
$('build').addEventListener('click',()=>{
 if(!state)return;
 const index=Number(document.querySelector('input[name="approach"]:checked').value);
 const choice=state.choices[index],notes=$('notes').value.trim(),length=$('length').value;
 const instructions={
  ru:['Задача','Подход','Мои пожелания','Ответь конкретно и без лишних вступлений.','Дай конкретный результат по выбранному подходу. Приведи один пример и укажи, как проверить результат. Если важного условия не хватает, задай один уточняющий вопрос. Не придумывай факты.'],
  en:['Task','Approach','My requirements','Keep the answer concise and practical.','Provide a concrete result following the chosen approach. Give one example and say how to check the result. Ask one clarifying question if a critical requirement is missing; don’t invent facts.'],
  tr:['Görev','Yaklaşım','İsteklerim','Kısa ve uygulanabilir bir yanıt ver.','Seçilen yaklaşıma göre somut bir sonuç ver. Bir örnek ve sonucu kontrol etme yöntemi ekle. Kritik bir ayrıntı eksikse bir soru sor; bilgi uydurma.']
 }[lang];
 $('output').value=[instructions[0]+': '+state.idea,instructions[1]+': '+choice.title+'. '+choice.detail,notes&&instructions[2]+': '+notes,instructions[length==='short'?3:4]].filter(Boolean).join('\n\n');
 $('result').hidden=false;$('result').scrollIntoView({block:'nearest'});tell(state.sample?18:-1);
});
$('copy').addEventListener('click',async()=>{
 try{await navigator.clipboard.writeText($('output').value);tell(19);}
 catch{$('output').focus();$('output').select();tell(20);}
});

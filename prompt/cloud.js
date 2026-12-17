// Each AI request is a separate, explicit user action. This script runs only in Prompt Studio.
'use strict';
(() => {
 const endpoint=document.querySelector('meta[name="prompt-api"]')?.content;
 if (!endpoint) return;
 const t={
   ru:['На устройстве','С ИИ','Cloudflare Workers AI получит идею, а на втором шаге также выбранный подход и пожелания. Данные не маскируются. Не вводите пароли и личные сведения.','Отправить идею ИИ','Собрать промпт с ИИ','ИИ готовит ответ…','ИИ недоступен или исчерпан лимит. Повторите позже или переключитесь на «На устройстве».','Слишком много запросов. Повторите через минуту.','Режим','Проверяйте ответы ИИ перед использованием.'],
   en:['On device','Use AI','Cloudflare Workers AI receives your idea, then the selected approach and notes when you build the prompt. Text is unmasked. Leave out private details and passwords.','Send idea to AI','Send and build with AI','Generating…','AI is unavailable or its quota is exhausted. Try later or select On device.','Too many requests. Try again in a minute.','Mode','Review AI-generated text before using it.'],
   tr:['Cihazda','Yapay zekâ','Cloudflare Workers AI fikrinizi, ikinci adımda seçiminizi ve notlarınızı da alır. Maskeleme yapılmaz. Şifre ve kişisel bilgi girmeyin.','Fikri yapay zekâya gönder','Gönder ve istemi oluştur','Yanıt hazırlanıyor…','Yapay zekâ kullanılamıyor veya kota doldu. Daha sonra deneyin ya da Cihazda seçeneğine geçin.','Bir dakika sonra tekrar deneyin.','Mod','Yapay zekâ yanıtını kontrol edin.'],
   kk:['Құрылғыда','ЖИ арқылы','Cloudflare Workers AI идеяңызды, екінші қадамда таңдаған тәсіл мен талаптарыңызды да алады. Деректер жасырылмайды. Жеке ақпарат пен құпиясөзді енгізбеңіз.','Идеяны ЖИ-ге жіберу','Жіберу және промпт құрастыру','Жауап дайындалуда…','ЖИ қолжетімсіз немесе лимит бітті. Кейінірек қайталаңыз немесе құрылғы режимін таңдаңыз.','Бір минуттан кейін қайталаңыз.','Режим','ЖИ жауабын тексеріп шығыңыз.']
 }[lang];
 const local=$('localMode'),cloud=$('cloudMode'),group=$('modes');
 group.setAttribute('aria-label',t[8]);
 local.textContent=t[0];cloud.textContent=t[1];group.hidden=false;
 let online=false, controller=null;
 function pending(active){
   for(const id of ['options','build']) $(id).disabled=active;
   $('ideaProgress').textContent=active && $('steps').hidden?t[5]:'';
   $('draftProgress').textContent=active && !$('steps').hidden?t[5]:'';
 }
 function cancel(){
   controller?.abort();controller=null; pending(false);
   $('draftError').textContent='';$('error').textContent='';
 }
 function mode(enabled){
   if(enabled===online)return;
   cancel();clear();tell(-1);online=enabled;
   local.setAttribute('aria-pressed',String(!online));cloud.setAttribute('aria-pressed',String(online));
   $('sample').hidden=online;
   $('privacy').textContent=online?t[2]:strings[4];
   $('options').textContent=online?t[3]:strings[5];
   $('build').textContent=online?t[4]:strings[12];
   $('reviewAI').textContent=online?t[9]:'';
   $('question').textContent='';
 }
 local.onclick=()=>mode(false);cloud.onclick=()=>mode(true);
 for(const id of ['idea','notes','length','choices']) $(id).addEventListener('input',cancel);
 async function run(task) {
   const first=task==='ideas';
   const idea=$('idea').value.trim();
   if(!idea){tell(17);$('idea').focus();return;}
   if(!first && !state)return;
   cancel();tell(-1);
   const payload={idea,lang,task};
   if(first){clear();$('question').textContent='';}
   else {
     const choice=state.choices[Number(document.querySelector('input[name="approach"]:checked').value)];
     Object.assign(payload,{title:choice.title,detail:choice.detail,notes:$('notes').value.trim(),length:$('length').value});
   }
   const current=controller=new AbortController();
   const timeout=setTimeout(()=>current.abort(),45000);
   pending(true);
   try{
     const r=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},
       credentials:'omit',referrerPolicy:'no-referrer',redirect:'error',cache:'no-store',
       body:JSON.stringify(payload),signal:current.signal});
     if(!r.ok) throw Error(String(r.status));
     const data=await r.json();
     if(controller!==current)return;
     if(first){
       if(data.choices?.length!==3 || !data.choices.every(c=>c.title && c.detail))throw Error();
       $('question').textContent=data.question||'';
       draw(idea,data.choices,false);
     } else {
       if(typeof data.prompt!=='string'||!data.prompt.trim()) throw Error();
       $('output').value=data.prompt;
       $('result').hidden=false;$('result').scrollIntoView({block:'start'});
     }
     tell(-1);
   } catch(e){
     if(controller===current) $(first?'error':'draftError').textContent=t[e.message==='429'?7:6];
   } finally{
     clearTimeout(timeout);
     if(controller===current){controller=null; pending(false);}
   }
 }
 for(const [id,task] of [['options','ideas'],['build','draft']]){
   $(id).addEventListener('click', e=>{
     if(!online)return;
     e.stopImmediatePropagation();run(task);
   },true);
 }
})();

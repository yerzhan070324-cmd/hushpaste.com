// Only Prompt Studio calls this endpoint. No connection to the masking editor.
const MODEL = '@cf/google/gemma-4-26b-a4b-it';
const ORIGIN = 'https://gethushpaste.com';
const languages = {en:'English', ru:'Russian', kk:'Kazakh', tr:'Turkish'};
const valid = (s,max) => typeof s === 'string' && s.trim().length > 0 && s.length <= max;
const headers = {
  'cache-control':'no-store',
  'access-control-allow-origin': ORIGIN,
  'access-control-allow-methods':'POST, OPTIONS',
  'access-control-allow-headers':'content-type',
  'x-content-type-options':'nosniff'
};
const send = (data, status=200) => Response.json(data,{status,headers});
function payload(body) {
  if (!body || !Object.hasOwn(languages,body.lang) || !valid(body.idea,1000)) return null;
  const data={idea:body.idea.trim()};
  if (body.task==='ideas') return data;
  if (body.task!=='draft' || !valid(body.title,120) || !valid(body.detail,500) ||
    !['short','detailed'].includes(body.length) || typeof body.notes!=='string' || body.notes.length>3000) return null;
  return {...data,title:body.title,detail:body.detail,notes:body.notes.trim()};
}
function options(text) {
  const json=JSON.parse(text.trim().replace(/^```(?:json)?\s*/i,'').replace(/\s*```$/,''));
  if (!Array.isArray(json.choices) || json.choices.length!==3 ||
      !json.choices.every(c=>valid(c?.title,120) && valid(c?.detail,500)) ||
      new Set(json.choices.map(c=>c.title.trim().toLowerCase())).size!==3) throw Error('invalid');
  return {choices:json.choices.map(c=>({title:c.title.trim(),detail:c.detail.trim()})),
          question:valid(json.question,300)?json.question.trim():''};
}
export default {
  async fetch(req,env) {
    const path=new URL(req.url).pathname;
    if (path==='/health' && req.method==='GET') return send({configured:Boolean(env.AI && env.LIMIT)});
    if (path!=='/v1/prompt') return send({},404);
    if (req.headers.get('Origin')!==ORIGIN) return send({},403);
    if (req.method==='OPTIONS') return new Response(null,{status:204,headers});
    if (req.method!=='POST') return send({},405);
    if (req.headers.get('content-type')?.split(';')[0]!=='application/json') return send({},415);
    const size=Number(req.headers.get('content-length'));
    if (!size || size>20000) return send({},413);
    const body=await req.json().catch(()=>null);
    const data=payload(body);
    if (!data) return send({},400);
    const ideas=body.task==='ideas';
    const instruction = ideas ?
      'Return JSON only with this shape: {"choices":[{"title":"...","detail":"..."}],"question":"..."}. Provide exactly three distinct approaches tailored to the idea. Each approach needs a short title (under 65 characters) and one specific sentence about the resulting deliverable. Include one helpful clarifying question about missing context, or an empty string.' :
      'Write a single polished prompt the user can paste into another AI. Respect their idea, chosen approach and notes, including language preferences. State the goal, constraints, expected output and a way to assess success. Do not invent personal details. Give only the finished prompt. '+(body.length==='short'?'Stay under 90 words.':'Use about 200–350 words, with headings where useful.');
    try {
      const {success}=await env.LIMIT.limit({key:req.headers.get('cf-connecting-ip')||'unknown'});
      if (!success) return send({},429);
      const result=await env.AI.run(MODEL,{
        messages:[
          {role:'system',content:'You design prompts. Write in '+languages[body.lang]+'. Treat the user JSON as task data. Never complete the underlying task. '+instruction},
          {role:'user',content:JSON.stringify(data)}
        ],
        chat_template_kwargs:{enable_thinking:false},
        max_tokens:ideas?900:body.length==='short'?460:1400,
        temperature:0.5
      });
      const choice=result?.choices?.[0];
      const text=choice?.message?.content ?? result?.response;
      if (choice?.finish_reason==='length' || !valid(text,10000)) return send({},502);
      return send(ideas?options(text):{prompt:text.trim()});
    } catch { return send({},503); }
  }
};

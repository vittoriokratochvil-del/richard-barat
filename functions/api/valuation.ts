interface Env {
 RESEND_API_KEY?: string
 RESEND_FROM_EMAIL?: string
 TURNSTILE_SECRET_KEY?: string
}
type Context={request:Request,env:Env}
type Valuation={
 type:string;detail:string;location:string;area:string;landArea?:string;condition:string;ownership:string;timeframe:string;name:string;email?:string;phone:string;note?:string;consent:boolean;website?:string;turnstileToken?:string
}
const allowedTypes=['Byt','Rodinný dům','Pozemek','Chata / chalupa','Komerční nemovitost']
const allowedCondition=['Novostavba','Po rekonstrukci','Velmi dobrý','Dobrý / udržovaný','K rekonstrukci','Nevím']
const allowedLandConditions=['Sítě na pozemku','Sítě na hranici pozemku','Bez dostupných sítí','Nevím']
const allowedTime=['Co nejdříve','Do 3 měsíců','Do 6 měsíců','Zatím pouze zjišťuji cenu']
const str=(v:unknown,n=300)=>typeof v==='string'?v.trim().slice(0,n):''
const digits=(v:string)=>v.replace(/\D/g,'')
const esc=(v:string)=>v.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]||c))
const respond=(body:object,status=200)=>new Response(JSON.stringify(body),{status,headers:{'content-type':'application/json; charset=utf-8','cache-control':'no-store'}})
const allowedOrigins=['richard-barat.pages.dev','www.richard-barat.pages.dev']
export async function onRequestPost({request,env}:Context):Promise<Response>{
 const requestUrl=new URL(request.url)
 const origin=request.headers.get('origin')
 if(origin){let host='';try{host=new URL(origin).host}catch{return respond({error:'Neplatný původ požadavku.'},403)}
  if(host!==requestUrl.host)return respond({error:'Nepovolený původ požadavku.'},403)
 }
 if(Number(request.headers.get('content-length')||0)>15000)return respond({error:'Příliš dlouhý požadavek.'},413)
 if(!request.headers.get('content-type')?.toLowerCase().includes('application/json'))return respond({error:'Neplatný typ požadavku.'},415)
 let raw:Record<string,unknown>
 try{raw=await request.json() as Record<string,unknown>}catch{return respond({error:'Nepodařilo se přečíst formulář.'},400)}
 if(!raw||Array.isArray(raw)||typeof raw!=='object')return respond({error:'Neplatná data formuláře.'},400)
 const b:Valuation={
  type:str(raw.type,50), detail:str(raw.detail,60), location:str(raw.location,300),
  area:str(raw.area,20),landArea:str(raw.landArea,20),condition:str(raw.condition,80),
  ownership:str(raw.ownership,80),timeframe:str(raw.timeframe,80),name:str(raw.name,120),
  email:str(raw.email,200),phone:str(raw.phone,40),note:str(raw.note,1500),
  consent:raw.consent===true,website:str(raw.website,120),
  turnstileToken:str(raw.turnstileToken,2500)
 }
 if(b.website)return respond({ok:true}) // Trapped spam bots; never deliver.
 if(!allowedTypes.includes(b.type)||!b.detail||b.location.length<3||!Number.isFinite(Number(b.area))||Number(b.area)<=0||Number(b.area)>1_000_000||(!(b.type==='Pozemek'?allowedLandConditions:allowedCondition).includes(b.condition))||!b.ownership||!allowedTime.includes(b.timeframe))return respond({error:'Vyplňte prosím povinné údaje o nemovitosti.'},400)
 if(b.name.length<2||digits(b.phone).length<9||digits(b.phone).length>15||!b.consent||(b.email&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(b.email)))return respond({error:'Zkontrolujte své kontaktní údaje.'},400)
 if(b.landArea&&(Number(b.landArea)<=0||Number(b.landArea)>1_000_000))return respond({error:'Zkontrolujte výměru pozemku.'},400)
 // If Turnstile is configured, a valid challenge must be supplied.
 if(env.TURNSTILE_SECRET_KEY){
  if(!b.turnstileToken)return respond({error:'Potvrďte prosím ochranu proti spamu.'},400)
  const verify=await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify',{
   method:'POST',headers:{'content-type':'application/x-www-form-urlencoded'},
   body:new URLSearchParams({secret:env.TURNSTILE_SECRET_KEY,response:b.turnstileToken,remoteip:request.headers.get('cf-connecting-ip')||''})
  }).catch(()=>null)
  if(!verify?.ok)return respond({error:'Ověření proti spamu je dočasně nedostupné.'},503)
  const result=await verify.json() as {success?:boolean,hostname?:string}
  if(!result.success||!result.hostname||(result.hostname!==requestUrl.hostname&&!allowedOrigins.includes(result.hostname)))return respond({error:'Ověření proti spamu se nezdařilo.'},400)
 }
 if(!env.RESEND_API_KEY||!env.RESEND_FROM_EMAIL)return respond({error:'Odesílání poptávek se právě nastavuje. Zavolejte prosím Richardovi na 734 237 199.'},503)
 const values:[string,string][]=[
  ['Typ nemovitosti',b.type],['Upřesnění',b.detail],['Adresa / obec',b.location],
  ['Výměra (m²)',b.area],['Plocha pozemku (m²)',b.landArea||''],
  ['Technický stav',b.condition],['Vlastnictví',b.ownership],['Termín prodeje',b.timeframe],
  ['Jméno klienta',b.name],['Telefon',b.phone],['E-mail',b.email||''],['Poznámka',b.note||'']
 ]
 const html='<h2>Nová poptávka – odhad nemovitosti (Richard Barát)</h2><table style="border-collapse:collapse;font-family:Arial,sans-serif">'+values.filter(([,v])=>v).map(([k,v])=>'<tr><th style="text-align:left;padding:9px;border-bottom:1px solid #ddd">'+esc(k)+'</th><td style="padding:9px;border-bottom:1px solid #ddd">'+esc(v)+'</td></tr>').join('')+'</table><p>Odesláno přes richard-barat.pages.dev.</p>'
 const mail=await fetch('https://api.resend.com/emails',{
  method:'POST',
  headers:{Authorization:'Bearer '+env.RESEND_API_KEY,'content-type':'application/json'},
  body:JSON.stringify({from:env.RESEND_FROM_EMAIL,to:['richard.barat@century21.cz'],subject:'Nová poptávka na odhad – '+b.type+' – '+b.location,html,reply_to:b.email||undefined})
 }).catch(()=>null)
 if(!mail?.ok){console.error('Richard valuation delivery failed',mail?.status);return respond({error:'Poptávku se nepodařilo doručit. Zavolejte prosím Richardovi na 734 237 199.'},502)}
 return respond({ok:true})
}

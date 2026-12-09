import { createFileRoute, Link } from '@tanstack/react-router'
import { useState } from 'react'
import { ArrowLeft, ArrowRight, Check, CheckCircle2, Home, Mail, Phone, ShieldCheck } from 'lucide-react'
import metadata from '../metadata.json'
import { canonicalUrl } from '../lib/canonical-url'

export const Route=createFileRoute('/nacenit-nemovitost')({
 head:()=>{const meta=metadata['/nacenit-nemovitost'];const canonical=canonicalUrl('/nacenit-nemovitost');return {meta:[{title:meta.title},{name:'description',content:meta.description}],links:canonical?[{rel:'canonical',href:canonical}]:[]}},
 component:ValuationPage
})

type Data={type:string,detail:string,location:string,area:string,landArea:string,condition:string,ownership:string,timeframe:string,name:string,email:string,phone:string,note:string,consent:boolean,website:string}
const empty:Data={type:'',detail:'',location:'',area:'',landArea:'',condition:'',ownership:'',timeframe:'',name:'',email:'',phone:'',note:'',consent:false,website:''}
const types=['Byt','Rodinný dům','Pozemek','Chata / chalupa','Komerční nemovitost']
const conditions=['Novostavba','Po rekonstrukci','Velmi dobrý','Dobrý / udržovaný','K rekonstrukci','Nevím']
const landConditions=['Sítě na pozemku','Sítě na hranici pozemku','Bez dostupných sítí','Nevím']
const periods=['Co nejdříve','Do 3 měsíců','Do 6 měsíců','Zatím pouze zjišťuji cenu']
const options=(type:string)=>type==='Pozemek'?['Stavební','Zahrada','Zemědělský','Lesní','Jiný / nevím']:type==='Komerční nemovitost'?['Kancelář','Obchod','Sklad','Výrobní objekt','Jiné']:type==='Chata / chalupa'?['Chata','Chalupa','Rekreační dům','Jiné']:['1+kk','1+1','2+kk','2+1','3+kk','3+1','4+kk','4+1','5+kk a větší','Jiné / nevím']

function ValuationPage(){
 const [step,setStep]=useState(0)
 const [data,setData]=useState<Data>(empty)
 const [state,setState]=useState<'ready'|'sending'|'success'>('ready')
 const [error,setError]=useState('')
 const set=<K extends keyof Data>(key:K,value:Data[K])=>{setData(v=>({...v,[key]:value}));setError('')}
 const valid=step===0?!!data.type&&!!data.detail:step===1?data.location.trim().length>2&&Number(data.area)>0&&(data.type!=='Rodinný dům'||!data.landArea||Number(data.landArea)>0):step===2?!!data.condition&&!!data.ownership&&!!data.timeframe:data.name.trim().length>=2&&data.phone.replace(/\D/g,'').length>=9&&(!data.email||/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))&&data.consent
 const detailLabel=data.type==='Pozemek'?'Druh pozemku':data.type==='Komerční nemovitost'?'Typ prostoru':data.type==='Chata / chalupa'?'Typ rekreační nemovitosti':'Dispozice'
 const next=()=>{if(valid){setStep(s=>Math.min(3,s+1));setError('');window.scrollTo({top:0,behavior:'smooth'})}}
 const manualEmail='mailto:richard.barat@century21.cz?subject='+encodeURIComponent('Žádost o odhad nemovitosti – '+data.type)+'&body='+encodeURIComponent(['Dobrý den, rád/a bych požádal/a o nezávazný odhad nemovitosti.','Typ: '+data.type,'Upřesnění: '+data.detail,'Lokalita: '+data.location,'Výměra: '+data.area+' m²',data.landArea?'Pozemek: '+data.landArea+' m²':'','Stav: '+data.condition,'Vlastnictví: '+data.ownership,'Termín: '+data.timeframe,'Jméno: '+data.name,'Telefon: '+data.phone,'E-mail: '+data.email,'Poznámka: '+data.note].filter(Boolean).join('\n'))
 const submit=async()=>{
  if(!valid||state==='sending')return
  setState('sending');setError('')
  try{
   const res=await fetch('/api/valuation',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(data)})
   const result=await res.json().catch(()=>({error:'Nepodařilo se zpracovat odpověď serveru.'}))
   if(!res.ok)throw new Error(result.error||'Poptávku se nepodařilo odeslat.')
   setState('success')
  }catch(e){setError(e instanceof Error?e.message:'Odeslání se nezdařilo.');setState('ready')}
 }
 const select=(key:keyof Data,items:string[])=> <div className="rich-form-choice">{items.map(x=><button type="button" className={data[key]===x?'selected':''} key={x} onClick={()=>set(key as 'type',x)} aria-pressed={data[key]===x}>{x}</button>)}</div>
 return <div className="richard-site rich-estimate"><header className="rich-estimate-head"><div className="rich-wrap"><Link to="/" className="rich-brand"><span>Richard <strong>Barát</strong><span className="rich-brand-point">.</span></span><small>REALITNÍ MAKLÉŘ · CENTURY 21</small></Link><Link to="/" className="rich-estimate-back"><ArrowLeft size={17}/> Zpět na web</Link></div></header>
 <main className="rich-estimate-main"><p className="rich-eyebrow">ODHAD CENY NEMOVITOSTI ZDARMA</p><h1 className="rich-estimate-title">Zjistěte, jakou hodnotu má <span>vaše nemovitost.</span></h1><p className="rich-estimate-intro">Zodpovězte pár jednoduchých otázek. Richard Barát získá podklady pro nezávazný individuální odhad a může se s vámi spojit.</p>
 {state==='success'?<div className="rich-form-card rich-form-done"><CheckCircle2 size={54}/><h2>Děkuji za vaši poptávku!</h2><p>Vaše informace byly úspěšně odeslány. Ohledně odhadu se s vámi spojím.</p><Link className="rich-btn rich-btn-gold" to="/">Zpět na úvod <ArrowRight size={17}/></Link></div>:<>
 <div className="rich-progress-top"><span>KROK {step+1} ZE 4</span><span>{Math.round((step+1)/4*100)} %</span></div><div className="rich-progress" role="progressbar" aria-valuenow={step+1} aria-valuemin={1} aria-valuemax={4} aria-label="Průběh dotazníku">{[0,1,2,3].map(i=><div key={i} className={i<=step?'active':''}/>)}</div>
 <div className="rich-form-card">
 {step===0&&<><p className="rich-eyebrow">01 / TYP NEMOVITOSTI</p><h2>Jakou nemovitost chcete nacenit?</h2>{select('type',types)}{data.type&&<><label className="rich-form-label">{detailLabel}</label>{select('detail',options(data.type))}</>}</>}
 {step===1&&<><p className="rich-eyebrow">02 / ZÁKLADNÍ PARAMETRY</p><h2>Kde se nemovitost nachází?</h2><label className="rich-form-label">Adresa nebo obec *<input autoComplete="street-address" value={data.location} onChange={e=>set('location',e.target.value)} placeholder="Např. Brno-Bystrc, ulice a číslo popisné"/></label><label className="rich-form-label">{data.type==='Pozemek'?'Plocha pozemku':'Užitná plocha'} (m²) *<input type="number" min="1" max="1000000" inputMode="decimal" value={data.area} onChange={e=>set('area',e.target.value)} placeholder="Např. 82"/></label>{data.type==='Rodinný dům'&&<label className="rich-form-label">Plocha pozemku (m²) – pokud víte<input type="number" min="1" max="1000000" inputMode="decimal" value={data.landArea} onChange={e=>set('landArea',e.target.value)} placeholder="Např. 450"/></label>}<p className="rich-form-info">Adresu můžete jednoduše napsat ručně. Přesné údaje můžeme upřesnit později.</p></>}
 {step===2&&<><p className="rich-eyebrow">03 / PODROBNOSTI</p><h2>Co ještě potřebujeme vědět?</h2><label className="rich-form-label">{data.type==='Pozemek'?'Inženýrské sítě / zasíťování':'Technický stav nemovitosti'} *</label>{select('condition',data.type==='Pozemek'?landConditions:conditions)}<label className="rich-form-label">Vlastnictví *</label>{select('ownership',data.type==='Byt'?['Osobní','Družstevní','Jiné / nevím']:['Osobní','Spoluvlastnictví','Jiné / nevím'])}<label className="rich-form-label">Kdy případně uvažujete o prodeji? *</label>{select('timeframe',periods)}</>}
 {step===3&&<><p className="rich-eyebrow">04 / KONTAKT</p><h2>Kam se vám mohu ozvat?</h2><div className="rich-summary"><span>Nemovitost</span><b>{data.type} – {data.detail}</b><span>Lokalita</span><b>{data.location}</b><span>Plocha</span><b>{data.area} m²</b></div><label className="rich-form-label">Jméno a příjmení *<input autoComplete="name" maxLength={120} value={data.name} onChange={e=>set('name',e.target.value)} placeholder="Vaše jméno"/></label><label className="rich-form-label">Telefon *<input type="tel" autoComplete="tel" maxLength={40} value={data.phone} onChange={e=>set('phone',e.target.value)} placeholder="+420 777 123 456"/></label><label className="rich-form-label">E-mail (nepovinný)<input type="email" autoComplete="email" maxLength={200} value={data.email} onChange={e=>set('email',e.target.value)} placeholder="vas@email.cz"/></label><label className="rich-form-label">Poznámka (nepovinná)<textarea rows={3} maxLength={1500} value={data.note} onChange={e=>set('note',e.target.value)} placeholder="Cokoliv důležitého k nemovitosti"/></label><label className="rich-checkbox"><input type="checkbox" checked={data.consent} onChange={e=>set('consent',e.target.checked)}/><span>Beru na vědomí, že Richard Barát použije uvedené kontaktní údaje k vyřízení mé nezávazné žádosti o odhad nemovitosti. Více informací najdete v zásadách ochrany osobních údajů. *</span></label><div style={{position:'absolute',left:'-9999px'}} aria-hidden="true"><label>Webová stránka<input tabIndex={-1} autoComplete="off" value={data.website} onChange={e=>set('website',e.target.value)}/></label></div></>}
 {error&&<div className="rich-form-error" role="alert">{error} Pokud automatické doručení nefunguje, můžete <a href={manualEmail} style={{textDecoration:'underline',fontWeight:800}}>otevřít připravenou poptávku ve svém e-mailu</a> nebo <a href="tel:+420734237199" style={{textDecoration:'underline'}}>zavolat Richardovi</a>. Odeslání e-mailu pak musíte sami potvrdit.</div>}
 <div className="rich-form-actions"><button type="button" className="rich-form-back" disabled={step===0||state==='sending'} onClick={()=>{setStep(s=>Math.max(0,s-1));setError('')}}>← Zpět</button>{step<3?<button type="button" className="rich-btn rich-btn-dark" disabled={!valid} onClick={next}>Pokračovat <ArrowRight size={18}/></button>:<button type="button" className="rich-btn rich-btn-gold" disabled={!valid||state==='sending'} onClick={submit}>{state==='sending'?'Odesílám…':'Odeslat poptávku'} <ArrowRight size={18}/></button>}</div>
 </div><div className="rich-form-info"><Link to="/ochrana-osobnich-udaju" style={{textDecoration:"underline"}}>Ochrana osobních údajů</Link><span> · </span><ShieldCheck size={16} style={{display:'inline-block',verticalAlign:'middle',marginRight:5}}/> Nezávazně a zdarma. Nejde o znalecký posudek ani automatický výpočet ceny. Telefon <a href="tel:+420734237199" style={{textDecoration:'underline'}}>734 237 199</a>.</div>
 </>}</main><footer className="rich-estimate-footer">Richard Barát · CENTURY 21 All Inclusive · <a href="mailto:richard.barat@century21.cz">richard.barat@century21.cz</a></footer>
 </div>
}

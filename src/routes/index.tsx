import { createFileRoute, Link } from '@tanstack/react-router'
import { useState } from 'react'
import { Check, Home, KeyRound, MapPin, Menu, Phone, Mail, X } from 'lucide-react'
import metadata from '../metadata.json'
import { canonicalUrl } from '../lib/canonical-url'
import { cz } from '../lib/cz'

type Photo={base:string,w:number,h:number}
const house:Photo={base:'/images/nemovitost-dum',w:1536,h:1024}
const apartment:Photo={base:'/images/interier-byt',w:1536,h:1152}
const garden:Photo={base:'/images/zahrada-dum',w:1536,h:1152}
function Pic({photo,alt,sizes,className}:{photo:Photo,alt:string,sizes:string,className?:string}){
 return <img src={photo.base+'-800.webp'} srcSet={photo.base+'-800.webp 800w, '+photo.base+'-1536.webp 1536w'} sizes={sizes} width={photo.w} height={photo.h} alt={alt} loading="lazy" decoding="async" className={className}/>
}
const portrait='/richard-portrait.svg'
const phone='tel:+420734237199'
const email='mailto:richard.barat@century21.cz'
const phoneText=cz('+420 734 237 199')
const listings='https://www.sreality.cz/adresar/century-21-all-inclusive-brno-bystrc/8285/makleri/328099'

export const Route=createFileRoute('/')({
 head:()=>{
  const meta=metadata['/']; const canonical=canonicalUrl('/')
  return {meta:[{title:meta.title},{name:'description',content:meta.description},{property:'og:title',content:meta.title},{property:'og:description',content:meta.description},{property:'og:type',content:'website'}],links:canonical?[{rel:'canonical',href:canonical}]:[]}
 },
 component:HomePage
})

const services=[
 {number:'01',icon:Home,title:'Chci prodat',text:cz('Správná cena, profesionální příprava a promyšlený postup od nabídky až po předání klíčů.'),photo:house,cta:'Jak probíhá prodej',href:'#postup'},
 {number:'02',icon:MapPin,title:'Chci znát cenu',text:cz('Nezávazný individuální odhad podle lokality, stavu nemovitosti a situace na trhu. Zcela zdarma.'),photo:apartment,cta:'Získat odhad zdarma',href:'/nacenit-nemovitost'},
 {number:'03',icon:KeyRound,title:'Chci pronajmout',text:cz('Pomoc s přípravou nabídky, prohlídkami a výběrem vhodného zájemce.'),photo:garden,cta:'Domluvit konzultaci',href:'#kontakt'}
]
const steps=[
 {n:'01',title:'Nejdřív si porozumíme',text:cz('Probereme vaši situaci, cíle, nemovitost i očekávání. Bez tlaku a bez velkých slibů.')},
 {n:'02',title:'Nastavíme správnou cenu',text:cz('Vycházím z lokality, stavu a srovnatelných nemovitostí. Cenu a strategii nabídky odsouhlasíme společně.')},
 {n:'03',title:'Připravíme prezentaci',text:cz('Domluvíme fotografie, popis, způsob inzerce a propagaci podle konkrétní nemovitosti.')},
 {n:'04',title:'Od zájemců ke klíčům',text:cz('Prohlídky, komunikace se zájemci a koordinace dalšího postupu až do dokončení obchodu.')},
]
const nav=[['Služby','#sluzby'],['Jak pracuji','#postup'],['O mně','#o-mne'],['Nemovitosti','#nabidka'],['Kontakt','#kontakt']]

function Brand(){return <Link to="/" className="rich-brand" aria-label="Richard Barát, úvod"><span>Richard <strong>Barát</strong><span className="rich-brand-point">.</span></span><small>REALITNÍ MAKLÉŘ · CENTURY 21</small></Link>}
function PageLink({href,children,className=''}:{href:string,children:React.ReactNode,className?:string}){
 if(href.startsWith('/'))return <Link to={href as '/nacenit-nemovitost'} className={className}>{children}</Link>
 return <a href={href} className={className}>{children}</a>
}
function Header(){
 const [open,setOpen]=useState(false)
 const close=()=>setOpen(false)
 return <header className="rich-header">
 <div className="rich-top"><div className="rich-wrap rich-top-inner"><span>CENTURY 21 ALL INCLUSIVE · BRNO</span><div><a href={phone}><Phone/>{phoneText}</a><a className="rich-top-mail" href={email}><Mail/>richard.barat@century21.cz</a></div></div></div>
 <div className="rich-wrap rich-nav-line"><Brand/><nav className="rich-desktop-nav" aria-label="Hlavní navigace">{nav.map(([title,url])=><a key={url} href={url}>{title}</a>)}</nav><Link className="rich-btn rich-btn-gold rich-nav-cta" to="/nacenit-nemovitost">Odhad zdarma</Link>
 <button className="rich-hamburger" aria-label={open?'Zavřít navigaci':'Otevřít navigaci'} aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X size={26}/>:<Menu size={26}/>}</button></div>
 {open&&<nav className="rich-mobile-nav" aria-label="Mobilní navigace">{nav.map(([title,url])=><a href={url} onClick={close} key={url}>{title}</a>)}<Link className="rich-btn rich-btn-gold" to="/nacenit-nemovitost" onClick={close}>Odhad ceny zdarma</Link><div className="rich-mobile-contact"><a href={phone}><Phone size={18}/>{phoneText}</a><a href={email}><Mail size={18}/>richard.barat@century21.cz</a></div></nav>}
 </header>
}
function Footer(){return <footer className="rich-footer"><div className="rich-wrap">
 <div className="rich-footer-cta"><div><h2>{cz('Zvažujete prodej nemovitosti?')}</h2><p>{cz('Ozvěte se mi. Probereme vaši situaci a navrhnu další postup.')}</p></div><a className="rich-btn rich-btn-gold" href={phone}>Domluvit konzultaci</a></div>
 <div className="rich-footer-grid">
  <div className="rich-footer-brand"><strong>Richard Barát<span>.</span></strong><p className="rich-footer-role">Realitní makléř</p><p>CENTURY 21 All Inclusive</p><p>{cz('Osobní přístup při prodeji, pronájmu a nacenění nemovitosti v Brně a okolí.')}</p></div>
  <div><h4>Navigace</h4><ul><li><a href="#sluzby">Služby</a></li><li><a href="#postup">Jak probíhá prodej</a></li><li><a href="#o-mne">O mně</a></li><li><a href="#nabidka">Nemovitosti</a></li></ul></div>
  <div><h4>Užitečné odkazy</h4><ul><li><Link to="/nacenit-nemovitost">Odhad ceny zdarma</Link></li><li><a href="#kontakt">Kontakt</a></li><li><Link to="/ochrana-osobnich-udaju">Ochrana osobních údajů</Link></li></ul></div>
  <div className="rich-footer-contact"><h4>Kontakt</h4><address><a href={phone}>{phoneText}</a><a href={email}>richard.barat@century21.cz</a><span>{cz('náměstí 28. dubna 1069/2')}<br/>{cz('635 00 Brno-Bystrc')}<br/>{cz('IČO 19430850')}</span></address></div>
 </div>
 <div className="rich-footer-bottom"><span>© {new Date().getFullYear()} Richard Barát</span><span>Realitní makléř CENTURY 21 All Inclusive</span></div></div></footer>}
function HomePage(){return <div className="richard-site"><Header/><main>
 <section className="rich-hero"><div className="rich-wrap rich-hero-layout"><div className="rich-hero-text"><p className="rich-eyebrow rich-eyebrow-line">REALITY S OSOBNÍM PŘÍSTUPEM</p><h1>{cz('Prodávat nemovitost?')}<br/><span>{cz('Rozhoduje správný přístup.')}</span></h1><p className="rich-lead">{cz('Pomohu vám správně nacenit nemovitost, připravit prodej a provést vás celým obchodem. Osobně a bez zbytečných slibů.')}</p><div className="rich-hero-buttons"><Link className="rich-btn rich-btn-gold" to="/nacenit-nemovitost">Nacenit nemovitost zdarma</Link><a className="rich-btn rich-btn-outline" href="#kontakt">Nezávazně se spojit</a></div><div className="rich-hero-trust"><span><Check size={17}/> Zdarma a nezávazně</span><span><Check size={17}/> Osobní komunikace</span><span><Check size={17}/> Zázemí CENTURY 21</span></div></div>
 <div className="rich-hero-person"><div className="rich-hero-circle" aria-hidden="true"/><img src={portrait} alt="Richard Barát, realitní makléř CENTURY 21" width="600" height="850" className="rich-hero-portrait" fetchPriority="high"/><div className="rich-person-label"><b>Richard Barát</b><span>Realitní makléř · Brno</span></div></div></div></section>
 <section id="sluzby" className="rich-section rich-wrap"><div className="rich-heading"><p className="rich-eyebrow">S ČÍM VÁM POMOHU</p><h2>{cz('Prodej, odhad ceny')} <span>{cz('i pronájem.')}</span></h2></div><div className="rich-service-grid">{services.map(s=><PageLink key={s.number} href={s.href} className="rich-service-card"><div className="rich-service-image"><Pic photo={s.photo} alt={s.title+', ilustrační fotografie'} sizes="(max-width:680px) 100vw, (max-width:940px) 38vw, 400px"/></div><div className="rich-service-content"><s.icon size={24} strokeWidth={1.6}/><h3>{s.title}</h3><p>{s.text}</p><span className="rich-service-cta">{s.cta}</span></div></PageLink>)}</div></section>
 <section id="postup" className="rich-process"><div className="rich-wrap rich-process-grid"><div className="rich-process-copy"><p className="rich-eyebrow">JAK PROBÍHÁ PRODEJ</p><h2>{cz('Čtyři kroky')} <span>{cz('od první schůzky ke klíčům.')}</span></h2><p className="rich-body">{cz('Vždy budete vědět, co se právě děje a co bude následovat.')}</p></div><div className="rich-steps">{steps.map(step=><div className="rich-step" key={step.n}><span>{step.n}</span><div><h3>{step.title}</h3><p>{step.text}</p></div></div>)}</div></div></section>
 <section className="rich-valuation"><div className="rich-wrap rich-valuation-layout"><div className="rich-valuation-photo"><Pic photo={apartment} alt="Světlý interiér nemovitosti, ilustrační fotografie" sizes="(max-width:940px) 100vw, 600px"/></div><div><p className="rich-eyebrow">ODHAD CENY ZDARMA</p><h2>{cz('Kolik má vaše nemovitost')} <span>{cz('skutečně hodnotu?')}</span></h2><p className="rich-body">{cz('Vyplňte krátký dotazník o typu, lokalitě, výměře a stavu nemovitosti. Individuální odhad s vámi pak probereme osobně.')}</p><ul><li><Check size={18}/> {cz('Zdarma a bez závazků')}</li><li><Check size={18}/> {cz('Osobní odhad, ne automatická kalkulačka')}</li><li><Check size={18}/> {cz('Byt, dům, pozemek i rekreační objekt')}</li></ul><Link className="rich-btn rich-btn-gold" to="/nacenit-nemovitost">Chci odhad zdarma</Link></div></div></section>
 <section id="o-mne" className="rich-section rich-about rich-wrap"><div className="rich-about-visual"><div className="rich-about-photo"><img src={portrait} alt="Richard Barát" loading="lazy"/></div></div><div className="rich-about-copy"><p className="rich-eyebrow">O MNĚ</p><h2>{cz('Osobní přístup')} <span>{cz('ke každému klientovi.')}</span></h2><p className="rich-body">{cz('Jmenuji se Richard Barát a působím jako realitní makléř v CENTURY 21 All Inclusive v Brně.')}</p><p className="rich-body">{cz('Ke každé nemovitosti i každému klientovi přistupuji individuálně. Nejdřív mě zajímá, co opravdu potřebujete. Teprve potom dává smysl hledat správné řešení.')}</p><p className="rich-body">{cz('Když právě neřeším nemovitosti, rád se věnuji rybaření. I tam je důležitá trpělivost, příprava a schopnost správně vyhodnotit situaci.')}</p><a href={phone} className="rich-btn rich-btn-outline">Zavolat Richardovi</a></div></section>
 <section id="nabidka" className="rich-section rich-offers"><div className="rich-wrap"><div className="rich-heading rich-heading-spread"><div><p className="rich-eyebrow">NEMOVITOSTI</p><h2>{cz('Aktuální nabídka')}</h2></div><p>{cz('Aktuální nemovitosti najdete na mém profilu na Sreality.cz.')}</p></div><a href={listings} target="_blank" rel="noopener noreferrer" className="rich-listing-banner"><Pic photo={garden} alt="Ilustrační fotografie rodinného domu, nejde o konkrétní nabídku" sizes="(max-width:1226px) 100vw, 1190px"/><div className="rich-listing-overlay"><span>PROFIL NA SREALITY.CZ</span><h3>{cz('Prohlédněte si aktuální nemovitosti')}</h3><span className="rich-btn rich-btn-gold">Zobrazit nabídku</span></div></a><p className="rich-small-note">{cz('Fotografie je ilustrační a nejde o konkrétní nabídku.')}</p></div></section>
 <section id="kontakt" className="rich-section rich-contact rich-wrap"><div><p className="rich-eyebrow">KONTAKT</p><h2>{cz('Máte otázku?')} <span>{cz('Ozvěte se mi.')}</span></h2><p className="rich-body">{cz('Zvažujete prodej nebo pronájem, nebo vás zajímá cena vaší nemovitosti? Zavolejte nebo napište.')}</p><div className="rich-contact-links"><a href={phone}><Phone size={22}/><span><small>ZAVOLEJTE MI</small>{phoneText}</span></a><a href={email}><Mail size={22}/><span><small>NAPIŠTE MI</small>richard.barat@century21.cz</span></a></div></div><div className="rich-contact-card"><p className="rich-eyebrow">ODHAD ZDARMA</p><h3>{cz('Chcete znát cenu své nemovitosti?')}</h3><p>{cz('Vyplňte krátký dotazník. Ozvu se vám s individuálním odhadem.')}</p><Link to="/nacenit-nemovitost" className="rich-btn rich-btn-gold rich-btn-block">Získat odhad zdarma</Link><div className="rich-office">CENTURY 21 All Inclusive<br/>{cz('náměstí 28. dubna 1069/2, Brno-Bystrc')}</div></div></section>
 </main><Footer/></div>}

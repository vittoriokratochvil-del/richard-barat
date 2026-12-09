import { createFileRoute, Link } from '@tanstack/react-router'
import { canonicalUrl } from '../lib/canonical-url'

export const Route=createFileRoute('/ochrana-osobnich-udaju')({
 head:()=>({meta:[{title:'Ochrana osobních údajů | Richard Barát'},{name:'description',content:'Informace o zpracování osobních údajů návštěvníků a zájemců o odhad ceny nemovitosti.'}],links:canonicalUrl('/ochrana-osobnich-udaju')?[{rel:'canonical',href:canonicalUrl('/ochrana-osobnich-udaju')}]:[]}),
 component:PrivacyPage
})
function PrivacyPage(){
 return <div className="richard-site"><header className="rich-estimate-head"><div className="rich-wrap"><Link to="/" className="rich-brand"><span>Richard <strong>Barát</strong><span className="rich-brand-point">.</span></span><small>REALITNÍ MAKLÉŘ · CENTURY 21</small></Link><Link to="/" className="rich-estimate-back">← Zpět na web</Link></div></header>
 <main className="rich-estimate-main" style={{maxWidth:820}}><p className="rich-eyebrow">INFORMACE PRO NÁVŠTĚVNÍKY</p><h1 className="rich-estimate-title">Ochrana <span>osobních údajů</span></h1>
 <div style={{background:'white',padding:'32px',border:'1px solid #dddddd',borderRadius:8,lineHeight:1.9,fontSize:14}}>
 <h2 style={{fontSize:21}}>Správce osobních údajů</h2><p>Richard Barát, IČO 19430850, realitní makléř CENTURY 21 All Inclusive. Kontaktní adresa kanceláře: náměstí 28. dubna 1069/2, 635 00 Brno-Bystrc. E-mail: <a href="mailto:richard.barat@century21.cz">richard.barat@century21.cz</a>, telefon +420 734 237 199.</p>
 <h2 style={{fontSize:21}}>Jaké údaje zpracovávám a proč</h2><p>Při vyplnění formuláře k odhadu nemovitosti zpracovávám údaje o nemovitosti (typ, lokalita, plocha, stav, termín prodeje a případné doplňující informace) a vámi zadané kontaktní údaje (jméno, telefon, případně e-mail). Údaje slouží pouze k vyřízení vaší žádosti a komunikaci o požadovaném odhadu. Právním základem je vyřízení vámi iniciované žádosti o službu a související předsmluvní komunikace podle čl. 6 odst. 1 písm. b) GDPR.</p>
 <h2 style={{fontSize:21}}>Příjemci a uchovávání</h2><p>Údaje mohou být v nezbytném rozsahu zpracovány poskytovatelem webhostingu Cloudflare a po zapojení automatického doručování poskytovatelem e-mailové služby. Případná spolupráce s realitní kanceláří CENTURY 21 All Inclusive se řídí jejím samostatným zpracováním údajů. Údaje z poptávky uchovávám po dobu potřebnou k vyřízení žádosti a navazující komunikace; při následné smluvní spolupráci mohou platit další zákonné lhůty.</p>
 <h2 style={{fontSize:21}}>Vaše práva</h2><p>Máte právo požadovat přístup ke svým údajům, jejich opravu, výmaz nebo omezení zpracování, případně vznést námitku, pokud je pro to právní důvod. Máte právo podat stížnost u Úřadu pro ochranu osobních údajů (www.uoou.gov.cz). Žádosti můžete zasílat na <a href="mailto:richard.barat@century21.cz">richard.barat@century21.cz</a>.</p>
 <h2 style={{fontSize:21}}>Webové technologie</h2><p>Web aktuálně nepoužívá reklamní měřicí pixely. Případné pozdější přidání analytických či reklamních technologií podléhá samostatnému posouzení a případnému souhlasu návštěvníka.</p>
 <p style={{fontSize:12,color:'#666'}}>Informace aktualizovány 9. prosince 2026.</p>
 </div></main></div>
}

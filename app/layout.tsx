import {t} from '../lib/i18n';
import {getLocale} from '../lib/i18n-server';
import {LanguageProvider} from '../components/language';
import {FloatingNavbar} from '../components/floating-navbar';
import type {Metadata} from 'next';
import Link from 'next/link';
import {MotionLayer} from '../components/portfolio';
import {secureUrl} from '../lib/projects';
import {siteUrl} from '../lib/site-url';
import '@fontsource-variable/manrope';
import '@fontsource-variable/space-grotesk';
import './styles.css';
import './cinematic.css';

export async function generateMetadata():Promise<Metadata>{const locale=await getLocale();return {
 title:{default:t(locale,"Portfólio AXYRON | Desenvolvimento de Sites e Experiências Digitais"),template:'%s | AXYRON'},
 description:t(locale,"Conheça os projetos desenvolvidos pela AXYRON. Sites personalizados, design premium e soluções digitais para empresas de diferentes segmentos."),
 metadataBase:new URL(siteUrl),
 openGraph:{type:'website',locale:locale.replace('-','_'),siteName:'AXYRON',images:['/capturas/mtm/desktop.webp']},
 twitter:{card:'summary_large_image'},
 icons:{icon:{url:'/axyron-official.webp',type:'image/webp'}},
};}
export default async function Layout({children}:{children:React.ReactNode}){
 const locale=await getLocale();
 const old=secureUrl(process.env.NEXT_PUBLIC_AXYRON_INSTITUTIONAL_URL||'');
 return <html lang={locale}><body><LanguageProvider locale={locale}><MotionLayer/><a className="skip" href="#conteudo">{t(locale,"Pular para o conteúdo")}</a>
   <FloatingNavbar institutionalUrl={old}/>
   <main id="conteudo">{children}</main><footer><div className="shell footer"><Link className="brand" href="/"><img className="brand-symbol" src="/axyron-official.webp" alt="" width="84" height="61"/><span className="brand-name">AXYRON<span>.IA</span></span></Link><p>{t(locale,"Desenvolvimento de sites e soluções digitais.")}</p><div><Link href="/projetos">{t(locale,"Projetos")}</Link><Link href="/privacidade">{t(locale,"Privacidade")}</Link><Link href="/admin">{t(locale,"Painel")}</Link></div></div></footer>
 </LanguageProvider></body></html>;
}

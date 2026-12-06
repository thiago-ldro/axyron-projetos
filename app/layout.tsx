import {t} from '../lib/i18n';
import {getLocale} from '../lib/i18n-server';
import {LanguageProvider,LanguageSelector} from '../components/language';
import type {Metadata} from 'next';
import Link from 'next/link';
import {MotionLayer} from '../components/portfolio';
import {secureUrl} from '../lib/projects';
import {siteUrl} from '../lib/site-url';
import '@fontsource-variable/manrope';
import '@fontsource-variable/space-grotesk';
import './styles.css';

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
 return <html lang={locale}><body><LanguageProvider locale={locale}><MotionLayer/><a className="skip" href="#conteudo"> {t(locale,"Pular para o conteúdo")} </a>
   <header className="header"><LanguageSelector/><div className="shell header-inner"><Link href="/" className="brand" aria-label={t(locale,"AXYRON.IA, início")}><img className="brand-symbol" src="/axyron-official.webp" alt="" width="84" height="61"/><span className="brand-name">AXYRON<span>.IA</span></span></Link><nav aria-label={t(locale,"Principal")}><Link href="/"> {t(locale,"Início")} </Link><Link href="/projetos"> {t(locale,"Projetos")} </Link><Link href="/#solucoes"> {t(locale,"Soluções")} </Link>{old&&<a href={old}> {t(locale,"Site institucional")} </a>}</nav><Link className="button secondary header-contact" href="/#contato"> {t(locale,"Contato")} </Link></div></header>
   <main id="conteudo">{children}</main><footer><div className="shell footer"><Link className="brand" href="/"><img className="brand-symbol" src="/axyron-official.webp" alt="" width="84" height="61"/><span className="brand-name">AXYRON<span>.IA</span></span></Link><p> {t(locale,"Desenvolvimento de sites e soluções digitais.")} </p><div><Link href="/projetos"> {t(locale,"Projetos")} </Link><Link href="/privacidade"> {t(locale,"Privacidade")} </Link><Link href="/admin"> {t(locale,"Painel")} </Link></div></div></footer>
 </LanguageProvider></body></html>;
}

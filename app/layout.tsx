import type {Metadata} from 'next';
import Link from 'next/link';
import {MotionLayer} from '../components/portfolio';
import {secureUrl} from '../lib/projects';
import {siteUrl} from '../lib/site-url';
import '@fontsource-variable/manrope';
import '@fontsource-variable/space-grotesk';
import './styles.css';

export const metadata:Metadata={
 title:{default:'Portfólio AXYRON | Desenvolvimento de Sites e Experiências Digitais',template:'%s | AXYRON'},
 description:'Conheça os projetos desenvolvidos pela AXYRON. Sites personalizados, design premium e soluções digitais para empresas de diferentes segmentos.',
 metadataBase:new URL(siteUrl),
 openGraph:{type:'website',locale:'pt_BR',siteName:'AXYRON',images:['/capturas/mtm/desktop.webp']},
 twitter:{card:'summary_large_image'},
 icons:{icon:'/marca.svg'},
};
export default function Layout({children}:{children:React.ReactNode}){
 const old=secureUrl(process.env.NEXT_PUBLIC_AXYRON_INSTITUTIONAL_URL||'');
 return <html lang="pt-BR"><body><MotionLayer/><a className="skip" href="#conteudo">Pular para o conteúdo</a>
   <header className="header"><div className="shell header-inner"><Link href="/" className="brand" aria-label="AXYRON, início">AXYRON<span>.</span></Link><nav aria-label="Principal"><Link href="/">Início</Link><Link href="/projetos">Projetos</Link><Link href="/#solucoes">Soluções</Link>{old&&<a href={old}>Site institucional</a>}</nav><Link className="button secondary header-contact" href="/#contato">Contato</Link></div></header>
   <main id="conteudo">{children}</main><footer><div className="shell footer"><Link className="brand" href="/">AXYRON<span>.</span></Link><p>Desenvolvimento de sites e soluções digitais.</p><div><Link href="/projetos">Projetos</Link><Link href="/privacidade">Privacidade</Link><Link href="/admin">Painel</Link></div></div></footer>
 </body></html>;
}

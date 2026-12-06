import type {Metadata} from 'next';
import Link from 'next/link';
import {MotionLayer} from '../components/portfolio';
import {FutureNav} from '../components/future-experience';
import {secureUrl} from '../lib/projects';
import {siteUrl} from '../lib/site-url';
import '@fontsource-variable/manrope';
import '@fontsource-variable/space-grotesk';
import './styles.css';
import './futuristic.css';

export const metadata:Metadata={
 title:{default:'Portfólio AXYRON | Desenvolvimento de Sites e Experiências Digitais',template:'%s | AXYRON'},
 description:'Conheça os projetos desenvolvidos pela AXYRON. Sites personalizados, design premium e soluções digitais para empresas de diferentes segmentos.',
 metadataBase:new URL(siteUrl),
 openGraph:{type:'website',locale:'pt_BR',siteName:'AXYRON',images:['/capturas/right-builder/desktop.webp']},
 twitter:{card:'summary_large_image'},
 icons:{icon:'/marca.svg'},
};
export default function Layout({children}:{children:React.ReactNode}){
 const old=secureUrl(process.env.NEXT_PUBLIC_AXYRON_INSTITUTIONAL_URL||'');
 return <html lang="pt-BR"><body><MotionLayer/><a className="skip" href="#conteudo">Pular para o conteúdo</a>
   <FutureNav institutional={old}/>
   <main id="conteudo">{children}</main><footer><div className="shell footer"><Link className="brand" href="/">AXYRON<span>.</span></Link><p>Desenvolvimento de sites e soluções digitais.</p><div><Link href="/projetos">Projetos</Link><Link href="/privacidade">Privacidade</Link><Link href="/admin">Painel</Link></div></div></footer>
 </body></html>;
}

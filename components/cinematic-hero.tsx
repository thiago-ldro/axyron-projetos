import Link from 'next/link';
import {getLocale} from '../lib/i18n-server';
import {t} from '../lib/i18n';
import {local} from '../lib/cinematic-content';
import type {Project} from '../lib/projects';
import {Inquiry} from './portfolio';
import {CinematicCarousel,HeroCount} from './cinematic-carousel';
export async function CinematicHero({projects}:{projects:Project[]}){
 const locale=await getLocale();
 const l=(pt:string,en:string,es:string)=>local(locale,[pt,en,es]);
 const international=projects.some(p=>p.categories.includes('Reino Unido'));
 return <>
  <section className="hero cinema-hero" aria-labelledby="cinema-title">
   <div className="cinema-ambient" aria-hidden="true"/>
   <div className="shell cinema-hero-inner">
    <Link className="cinema-announcement" href="#como-funciona"><b>{l('NOVO','NEW','NUEVO')}</b><span>{l('Uma nova geração de experiências digitais','A new generation of digital experiences','Una nueva generación de experiencias digitales')}</span><span aria-hidden="true">→</span></Link>
    <h1 id="cinema-title" className="cinema-title"><span className="cinema-line cinema-line-1">{t(locale,'Não criamos apenas sites.')}</span><span className="cinema-line cinema-line-2">{l('Criamos experiências','We create extraordinary','Creamos experiencias')}</span><em className="cinema-line cinema-line-3">{l('digitais extraordinárias.','digital experiences.','digitales extraordinarias.')}<i aria-hidden="true"/></em></h1>
    <p className="cinema-subtitle">{l('Desenvolvemos sites, sistemas e automações que unem design, estratégia e tecnologia para transformar negócios.','We build websites, systems and automation that unite design, strategy and technology to transform businesses.','Desarrollamos sitios, sistemas y automatizaciones que unen diseño, estrategia y tecnología para transformar negocios.')}</p>
    <div className="cinema-actions"><Link className="button primary cinema-primary" data-magnetic href="#trabalhos">{t(locale,'Explorar projetos')}<span aria-hidden="true">→</span></Link><Inquiry className="button secondary cinema-secondary">{t(locale,'Solicitar demonstração')}</Inquiry></div>
    <dl className="cinema-metrics"><div><dd><HeroCount value={projects.length}/></dd><dt>{l('Projetos publicados','Published projects','Proyectos publicados')}</dt></div><div><dd>03</dd><dt>{l('Frentes de atuação','Core services','Áreas de actuación')}</dt></div><div><dd>{international?'BR · UK':'BR'}</dd><dt>{international?l('Presença internacional','International presence','Presencia internacional'):l('Presença digital','Digital presence','Presencia digital')}</dt></div></dl>
   </div>
  </section>
  <CinematicCarousel projects={projects}/>
 </>;
}

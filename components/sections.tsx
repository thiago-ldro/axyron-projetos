import {t} from '../lib/i18n';
import {getLocale} from '../lib/i18n-server';
import Link from 'next/link';
import {categoriesFrom,type Project} from '../lib/projects';
import {Devices,Inquiry} from './portfolio';
import {DigitalImmersion} from './digital-immersion';
import {TypewriterTitle} from './typewriter-title';

export async function Hero({projects}:{projects:Project[]}){
  const locale=await getLocale();
  const visuals=projects.filter(p=>p.media.desktop);
  const first=projects.find(x=>x.slug==='right-builder')||visuals[0]||projects[0];
  const second=visuals.find(x=>x.slug==='arquitetura-engenharia')||visuals.find(x=>x.slug!==first?.slug);
  return <><section className="hero hero-centered hero-stacked"><div className="shell hero-inner">
    <div className="hero-copy"><p className="eyebrow"><i/> AXYRON® — SELECTED WORKS</p><TypewriterTitle locale={locale} pretitle={t(locale,"Não criamos apenas sites.")} first={t(locale,"Criamos")} second={t(locale,"experiências")} phrases={[t(locale,"digitais."),locale==='pt-BR'?'que transformam.':locale==='en-GB'?'impact.':'que transforman.']}/>
    <p>{t(locale,"Estratégia, design e tecnologia para transformar negócios e gerar oportunidades.")}</p>
    <div className="actions hero-actions hero-actions-compact"><Link className="button primary" href="#trabalhos">{t(locale,"Explorar projetos")}<span aria-hidden="true">↓</span></Link><Inquiry className="button secondary">{t(locale,"Quero um projeto exclusivo")}</Inquiry></div></div>

  </div><div className="shell hero-foot"><span>{t(locale,"ESTRATÉGIA · DESIGN · TECNOLOGIA")}</span><Link href="#trabalhos">{t(locale,"Desça para explorar")}<span aria-hidden="true">↓</span></Link></div></section>{first&&<DigitalImmersion><section className="featured-showcase" aria-label={t(locale,"Projeto em destaque")}><div className="shell"><p className="eyebrow"><i/>{t(locale,"PROJETO INTERNACIONAL EM DESTAQUE")}</p>    <div className="hero-visual">{second&&<div className="hero-device ghost"><Devices project={second} eager/></div>}{first&&<div className="hero-device lead"><Devices project={first} eager/>{first.slug==='right-builder'&&<div className="hero-international"><span aria-hidden="true">🇬🇧</span><div><strong>Right Builder Co.</strong><small>{t(locale,"Projeto internacional · Reino Unido")}</small></div></div>}</div>}</div></div></section></DigitalImmersion>}</>;
}
export async function Indicators({projects}:{projects:Project[]}){
  const locale=await getLocale();
  return <dl className="shell indicators"><div><dd>{String(projects.length).padStart(2,'0')}</dd><dt>{t(locale,"Projetos no portfólio")}</dt></div><div><dd>{String(categoriesFrom(projects).length).padStart(2,'0')}</dd><dt>{t(locale,"Segmentos representados")}</dt></div><div><dd>Design</dd><dt>{t(locale,"Experiência responsiva")}</dt></div><div><dd>Dev</dd><dt>{t(locale,"Desenvolvimento personalizado")}</dt></div></dl>;
}
const differences=['Design exclusivo','Desenvolvimento personalizado','Experiência mobile','Integração com WhatsApp','Animações e interatividade','Automação de processos','Sistemas personalizados','Soluções adaptadas ao negócio'];
export async function Services(){
  const locale=await getLocale();
  return <section id="solucoes" className="section services"><div className="shell service-grid"><div><p className="eyebrow">{t(locale,"SOLUÇÕES DIGITAIS")}</p><h2>{t(locale,"Seu negócio pode ser o próximo.")}</h2><p>{t(locale,"Desenvolvemos experiências digitais personalizadas para fortalecer sua marca, melhorar sua presença online e criar novas oportunidades de negócio.")}</p></div>
    <ul>{differences.map(item=><li key={item}><span aria-hidden="true">+</span>{t(locale,item)}</li>)}</ul></div></section>;
}
export async function CTA(){
  const locale=await getLocale();
  return <section className="section cta" id="contato"><div className="shell"><p className="eyebrow">{t(locale,"DEMONSTRAÇÃO PERSONALIZADA")}</p><h2>{t(locale,"Imagine sua empresa com um site assim.")}</h2><p>{t(locale,"Solicite uma demonstração personalizada e descubra o que podemos desenvolver para a presença digital do seu negócio.")}</p><Inquiry>{t(locale,"Quero uma demonstração sem compromisso")}</Inquiry></div></section>;
}

import Link from 'next/link';
import {categoriesFrom,type Project} from '../lib/projects';
import {Devices,Inquiry} from './portfolio';
import {DigitalImmersion} from './digital-immersion';

export function Hero({projects}:{projects:Project[]}){
  const visuals=projects.filter(p=>p.media.desktop);
  const first=projects.find(x=>x.slug==='right-builder')||visuals[0]||projects[0];
  const second=visuals.find(x=>x.slug==='arquitetura-engenharia')||visuals.find(x=>x.slug!==first?.slug);
  return <><section className="hero hero-centered hero-stacked"><div className="shell hero-inner">
    <div className="hero-copy"><p className="eyebrow"><i/> AXYRON® — SELECTED WORKS</p><h1><span className="hero-pretitle">Não criamos apenas sites.</span><em className="hero-words"><span>Criamos</span>{' '}<span>experiências</span>{' '}<span>digitais.</span></em></h1>
    <p>Estratégia, design e tecnologia para transformar negócios e gerar oportunidades.</p>
    <div className="actions hero-actions hero-actions-compact"><Link className="button primary" href="#trabalhos">Explorar projetos <span aria-hidden="true">↓</span></Link><Inquiry className="button secondary">Quero um projeto exclusivo</Inquiry></div></div>

  </div><div className="shell hero-foot"><span>ESTRATÉGIA · DESIGN · TECNOLOGIA</span><Link href="#trabalhos">Desça para explorar <span aria-hidden="true">↓</span></Link></div></section>{first&&<DigitalImmersion><section className="featured-showcase" aria-label="Projeto em destaque"><div className="shell"><p className="eyebrow"><i/> PROJETO INTERNACIONAL EM DESTAQUE</p>    <div className="hero-visual">{second&&<div className="hero-device ghost"><Devices project={second} eager/></div>}{first&&<div className="hero-device lead"><Devices project={first} eager/>{first.slug==='right-builder'&&<div className="hero-international"><span aria-hidden="true">🇬🇧</span><div><strong>Right Builder Co.</strong><small>Projeto internacional · Reino Unido</small></div></div>}</div>}</div></div></section></DigitalImmersion>}</>;
}
export function Indicators({projects}:{projects:Project[]}){
  return <dl className="shell indicators"><div><dd>{String(projects.length).padStart(2,'0')}</dd><dt>Projetos no portfólio</dt></div><div><dd>{String(categoriesFrom(projects).length).padStart(2,'0')}</dd><dt>Segmentos representados</dt></div><div><dd>Design</dd><dt>Experiência responsiva</dt></div><div><dd>Dev</dd><dt>Desenvolvimento personalizado</dt></div></dl>;
}
const differences=['Design exclusivo','Desenvolvimento personalizado','Experiência mobile','Integração com WhatsApp','Animações e interatividade','Automação de processos','Sistemas personalizados','Soluções adaptadas ao negócio'];
export function Services(){
  return <section id="solucoes" className="section services"><div className="shell service-grid"><div><p className="eyebrow">SOLUÇÕES DIGITAIS</p><h2>Seu negócio pode ser o próximo.</h2><p>Desenvolvemos experiências digitais personalizadas para fortalecer sua marca, melhorar sua presença online e criar novas oportunidades de negócio.</p></div>
    <ul>{differences.map(item=><li key={item}><span aria-hidden="true">+</span>{item}</li>)}</ul></div></section>;
}
export function CTA(){
  return <section className="section cta" id="contato"><div className="shell"><p className="eyebrow">DEMONSTRAÇÃO PERSONALIZADA</p><h2>Imagine sua empresa com um site assim.</h2><p>Solicite uma demonstração personalizada e descubra o que podemos desenvolver para a presença digital do seu negócio.</p><Inquiry>Quero uma demonstração sem compromisso</Inquiry></div></section>;
}

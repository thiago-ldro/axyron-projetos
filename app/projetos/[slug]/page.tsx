import type {Metadata} from 'next';
import Link from 'next/link';
import {notFound} from 'next/navigation';
import {getProjects} from '../../../lib/projects-server';
import {projectTypes} from '../../../lib/projects';
import {Devices,Gallery,Inquiry,PreviewButton,Visit} from '../../../components/portfolio';

type Props={params:Promise<{slug:string}>};
export async function generateMetadata({params}:Props):Promise<Metadata>{
 const {slug}=await params;
 const project=(await getProjects()).find(x=>x.slug===slug);
 if(!project)return {title:'Projeto indisponível',robots:{index:false,follow:false}};
 const canonical='/projetos/'+slug;
 return {title:project.name+' • Portfólio',description:project.description,alternates:{canonical},openGraph:{type:'website',title:project.name+' | AXYRON',description:project.description,url:canonical,images:project.media.desktop?[project.media.desktop]:[]}};
}
export default async function ProjectPage({params}:Props){
 const {slug}=await params;
 const projects=await getProjects();
 const project=projects.find(x=>x.slug===slug);
 if(!project)notFound();
 const related=projects.filter(x=>x!==project&&x.categories.some(c=>project.categories.includes(c)));
 const alternatives=(related.length?related:projects.filter(x=>x!==project)).slice(0,2);
 return <div className="public-site"><section className="detail-hero"><div className="shell"><Link className="text-link" href="/projetos#trabalhos">Voltar aos projetos</Link><p className="eyebrow">{project.segment} · {projectTypes[project.kind]}</p><h1>{project.categories.includes('Reino Unido')&&<span aria-hidden="true">🇬🇧 </span>}{project.name}</h1><p className="lead">{project.description}</p><div className="actions"><PreviewButton project={project} className="button primary"/><Visit project={project}/></div><div className="detail-art"><Devices project={project} eager/></div></div></section>
  <section className="section"><div className="shell case-grid"><div><p className="eyebrow">CONCEITO</p><h2>O projeto.</h2><p>{project.concept||project.description}</p>{project.identity&&<><h3>Identidade visual</h3><p>{project.identity}</p></>}</div>
  {!!project.features.length&&<div><p className="eyebrow">FUNCIONALIDADES</p><ul>{project.features.map(x=><li key={x}>{x}</li>)}</ul></div>}</div></section>
  {(project.media.desktop||project.media.mobile)&&<section className="section case-captures"><div className="shell"><p className="eyebrow">CAPTURAS REAIS</p><h2>O site em dois formatos.</h2><div className="case-images">{project.media.desktop&&<figure><img src={project.media.desktop} alt={'Captura desktop de '+project.name} loading="lazy"/><figcaption>Desktop</figcaption></figure>}{project.media.mobile&&<figure><img src={project.media.mobile} alt={'Captura mobile de '+project.name} loading="lazy"/><figcaption>Mobile</figcaption></figure>}</div><PreviewButton project={project} label="Explorar as capturas"/></div></section>}
  {!!alternatives.length&&<section className="section"><div className="shell"><p className="eyebrow">PORTFÓLIO</p><h2>Outros projetos.</h2><Gallery projects={alternatives} filters={false}/></div></section>}
  <section className="section cta"><div className="shell"><h2>Seu próximo projeto começa com uma conversa.</h2><Inquiry project={project}>Quero um projeto semelhante</Inquiry></div></section>
 </div>;
}

import type {Metadata} from 'next';
import {Gallery,Showcase} from '../../components/portfolio';
import {ResultsBar} from '../../components/results-bar';
import {CTA,Hero,Indicators,Services} from '../../components/sections';
import {SceneMotion} from '../../components/future-experience';
import {getProjects} from '../../lib/projects-server';

export const metadata:Metadata={title:{absolute:'Portfólio AXYRON | Desenvolvimento de Sites e Experiências Digitais'},alternates:{canonical:'/projetos'}};
export default async function Projects(){
 const projects=await getProjects();
 return <div className="public-site"><SceneMotion/><Hero projects={projects}/><Indicators projects={projects}/>
  <section id="trabalhos" className="section"><div className="shell">
   <div className="section-heading"><div><p className="eyebrow">GALERIA DE PROJETOS</p><h2>Ideias transformadas em experiências reais.</h2></div><p>Explore alguns dos projetos desenvolvidos pela AXYRON e descubra como criamos soluções digitais para diferentes segmentos.</p></div>
   <Gallery projects={projects}/>
  </div></section><Showcase projects={projects}/><ResultsBar/><Services/><CTA/></div>;
}

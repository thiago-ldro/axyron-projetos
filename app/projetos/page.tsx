import {t} from '../../lib/i18n';
import {getLocale} from '../../lib/i18n-server';
import type {Metadata} from 'next';
import {Gallery,CountryMarquee} from '../../components/portfolio';
import {CinematicHero} from '../../components/cinematic-hero';
import {CapabilityMarquee} from '../../components/cinematic-carousel';
import {ProcessExperience,TransformationStory} from '../../components/cinematic-process';
import {CTA,Indicators,Services} from '../../components/sections';
import {getProjects} from '../../lib/projects-server';

export async function generateMetadata():Promise<Metadata>{const locale=await getLocale();return {title:{absolute:t(locale,"Portfólio AXYRON | Desenvolvimento de Sites e Experiências Digitais")},alternates:{canonical:'/projetos'}};}
export default async function Projects(){
 const locale=await getLocale();
 const projects=await getProjects();
 return <div className="public-site"><CountryMarquee/><CinematicHero projects={projects}/><CapabilityMarquee/><Indicators projects={projects}/>
  <section id="trabalhos" className="section"><div className="shell">
   <div className="section-heading"><div><p className="eyebrow">{t(locale,"GALERIA DE PROJETOS")}</p><h2>{t(locale,"Ideias transformadas em experiências reais.")}</h2></div><p>{t(locale,"Explore alguns dos projetos desenvolvidos pela AXYRON e descubra como criamos soluções digitais para diferentes segmentos.")}</p></div>
   <Gallery projects={projects} filters={false}/>
  </div></section><ProcessExperience/><TransformationStory/><CapabilityMarquee/><Services/><CTA/></div>;
}

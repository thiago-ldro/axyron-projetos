import type {Metadata} from 'next';
import {CountryMarquee,Gallery} from '../components/portfolio';
import {ResultsBar} from '../components/results-bar';
import {CTA,Indicators,Services} from '../components/sections';
import {FuturisticHero,Ecosystem,SceneMotion} from '../components/future-experience';
import {getProjects} from '../lib/projects-server';

export const metadata: Metadata = {alternates: {canonical: '/'}};

export default async function Home(){
 const projects=await getProjects();
 return <div className="public-site"><SceneMotion/><CountryMarquee/><FuturisticHero/><Ecosystem/><ResultsBar/>
   <section className="section" id="trabalhos" aria-labelledby="portfolio-title">
     <div className="shell">
       <div className="section-heading"><div><p className="eyebrow">SELECTED WORKS / 02</p><h2 id="portfolio-title">Portfólio completo.</h2></div><p>Experiências reais, projetos nacionais e internacionais. Explore as capturas e os sites desenvolvidos.</p></div>
       <Gallery projects={projects} filters={false}/>
     </div>
   </section>
   <Indicators projects={projects}/><Services/><CTA/></div>;
}

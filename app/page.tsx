import {t} from '../lib/i18n';
import {getLocale} from '../lib/i18n-server';
import type {Metadata} from 'next';
import {CountryMarquee,Gallery} from '../components/portfolio';
import {CinematicHero} from '../components/cinematic-hero';
import {CapabilityMarquee} from '../components/cinematic-carousel';
import {ProcessExperience,TransformationStory} from '../components/cinematic-process';
import {CTA,Indicators,Services} from '../components/sections';
import {getProjects} from '../lib/projects-server';

export const metadata: Metadata = {alternates: {canonical: '/'}};

export default async function Home(){
 const locale=await getLocale();
 const projects=await getProjects();
 return <div className="public-site"><CountryMarquee/><CinematicHero projects={projects}/><CapabilityMarquee/><ProcessExperience/><TransformationStory/>
   <section className="section" id="trabalhos" aria-labelledby="portfolio-title">
     <div className="shell">
       <div className="section-heading"><h2 id="portfolio-title">{t(locale,"Portfólio completo.")}</h2></div>
       <Gallery projects={projects} filters={false}/>
     </div>
   </section>
   <Indicators projects={projects}/><CapabilityMarquee/><Services/><CTA/></div>;
}

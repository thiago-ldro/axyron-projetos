import {t} from '../lib/i18n';
import {getLocale} from '../lib/i18n-server';
import type {Metadata} from 'next';
import {CountryMarquee,Gallery} from '../components/portfolio';
import {ResultsBar} from '../components/results-bar';
import {CTA,Hero,Indicators,Services} from '../components/sections';
import {getProjects} from '../lib/projects-server';

export const metadata: Metadata = {alternates: {canonical: '/'}};

export default async function Home(){
 const locale=await getLocale();
 const projects=await getProjects();
 return <div className="public-site"><CountryMarquee/><Hero projects={projects}/><ResultsBar/>
   <section className="section" id="trabalhos" aria-labelledby="portfolio-title">
     <div className="shell">
       <div className="section-heading"><h2 id="portfolio-title"> {t(locale,"Portfólio completo.")} </h2></div>
       <Gallery projects={projects} filters={false}/>
     </div>
   </section>
   <Indicators projects={projects}/><Services/><CTA/></div>;
}

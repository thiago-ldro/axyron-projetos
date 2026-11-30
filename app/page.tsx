import type {Metadata} from 'next';
import Link from 'next/link';
import {Gallery} from '../components/portfolio';
import {CTA,Hero,Indicators,Services} from '../components/sections';
import {getProjects} from '../lib/projects-server';

export const metadata: Metadata = {alternates: {canonical: '/'}};

export default async function Home(){
 const projects=await getProjects();
 const selected=projects.filter(p=>p.featured).slice(0,3);
 return <><Hero projects={projects}/><Indicators projects={projects}/>
   <section className="section" id="selecionados"><div className="shell"><div className="section-heading"><div><p className="eyebrow">PORTFÓLIO</p><h2>Projetos selecionados.</h2></div><Link className="button secondary" href="/projetos">Ver portfólio completo</Link></div><Gallery projects={selected} filters={false}/></div></section>
   <Services/><CTA/></>;
}

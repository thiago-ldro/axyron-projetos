'use client';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {useEffect,useRef,useState} from 'react';
import {t} from '../lib/i18n';
import {LanguageSelector,useLocale} from './language';

type Section='home'|'projects'|'solutions'|'contact';
export function FloatingNavbar({institutionalUrl}:{institutionalUrl:string}){
 const locale=useLocale(),pathname=usePathname();
 const header=useRef<HTMLElement>(null);
 const toggle=useRef<HTMLButtonElement>(null);
 const [expanded,setExpanded]=useState(false);
 const [scrolled,setScrolled]=useState(false);
 const [active,setActive]=useState<Section|null>(pathname.startsWith('/projetos')?'projects':pathname==='/'?'home':null);
 useEffect(()=>{
  let frame=0;
  function update(){
   frame=0;
   setScrolled(window.scrollY>24);
   const line=(header.current?.getBoundingClientRect().bottom??72)+Math.min(110,innerHeight*.12);
   let current:Section|null=pathname.startsWith('/projetos')?'projects':pathname==='/'?'home':null;
   for(const [id,key] of [['trabalhos','projects'],['solucoes','solutions'],['contato','contact']] as const){
    const el=document.getElementById(id);
    if(el&&el.getBoundingClientRect().top<=line)current=key;
   }
   const contact=document.getElementById('contato');
   if(contact&&contact.getBoundingClientRect().top<innerHeight*.8&&scrollY+innerHeight>=document.documentElement.scrollHeight-8)current='contact';
   setActive(current);
  }
  function schedule(){if(!frame)frame=requestAnimationFrame(update);}
  update();
  window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',schedule);window.addEventListener('hashchange',schedule);
  return()=>{cancelAnimationFrame(frame);window.removeEventListener('scroll',schedule);window.removeEventListener('resize',schedule);window.removeEventListener('hashchange',schedule);};
 },[pathname]);
 useEffect(()=>{
  function outside(event:PointerEvent){if(event.target instanceof Node&&!header.current?.contains(event.target))setExpanded(false);}
  function escape(event:KeyboardEvent){if(event.key==='Escape'&&expanded&&!header.current?.querySelector('.language-dropdown[open]')){setExpanded(false);toggle.current?.focus();}}
  document.addEventListener('pointerdown',outside);document.addEventListener('keydown',escape);
  return()=>{document.removeEventListener('pointerdown',outside);document.removeEventListener('keydown',escape);};
 },[expanded]);
 const home=pathname==='/';
 const projectHref=home?'#trabalhos':'/projetos#trabalhos';
 const solutionsHref=home?'#solucoes':pathname==='/projetos'?'#solucoes':'/#solucoes';
 const contactHref=home||pathname==='/projetos'?'#contato':'/#contato';
 const link=(key:Section,label:string,href:string,extra='')=><Link className={'pill-link '+extra+(active===key?' is-active':'')} href={href} aria-current={active===key?'location':undefined} onClick={()=>{setActive(key);setExpanded(false);}}><span>{t(locale,label)}</span></Link>;
 const menuLabel=locale==='pt-BR'?(expanded?'Fechar menu':'Abrir menu'):locale==='en-GB'?(expanded?'Close menu':'Open menu'):(expanded?'Cerrar menú':'Abrir menú');
 return <header className={'header floating-header'+(scrolled?' is-scrolled':'')+(expanded?' mobile-expanded':'')} ref={header}>
  <div className="shell header-inner floating-pill">
   <Link href="/" className="brand" aria-label={t(locale,"AXYRON.IA, início")} onClick={()=>{setExpanded(false);setActive('home');}}><img className="brand-symbol" src="/axyron-official.webp" alt="" width="84" height="61"/><span className="brand-name">AXYRON<span>.IA</span></span></Link>
   <nav id="floating-navigation" className="pill-nav" aria-label={t(locale,"Principal")}>
    <div className="pill-links">
     {link('home','Início','/')}
     {link('projects','Projetos',projectHref)}
     {link('solutions','Soluções',solutionsHref)}
     {link('contact','Contato',contactHref,'pill-mobile-contact')}
     {institutionalUrl&&<a className="pill-link pill-mobile-institutional" href={institutionalUrl} onClick={()=>setExpanded(false)}>{t(locale,"Site institucional")}</a>}
    </div>
    <LanguageSelector/>
    {institutionalUrl&&<a className="pill-institutional" href={institutionalUrl}>{t(locale,"Site institucional")}</a>}
    
   </nav>
   <Link className={'button secondary header-contact pill-contact'+(active==='contact'?' is-active':'')} href={contactHref} aria-current={active==='contact'?'location':undefined} onClick={()=>setActive('contact')}>{t(locale,"Contato")}</Link>
   <button ref={toggle} type="button" className="pill-toggle" aria-label={menuLabel} aria-controls="floating-navigation" aria-expanded={expanded} onClick={()=>setExpanded(v=>!v)}><svg width="21" height="21" viewBox="0 0 24 24" fill="none" aria-hidden="true">{expanded?<path d="m6 6 12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>:<path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>}</svg></button>
  </div>
 </header>;
}

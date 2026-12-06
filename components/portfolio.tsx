'use client';
import {t,enquiryMessage} from '../lib/i18n';
import {useLocale} from './language';


import Link from 'next/link';
import {useMotionValueEvent,useReducedMotion,useScroll} from 'motion/react';
import {useEffect,useId,useRef,useState} from 'react';
import {categoriesFrom,commercialNumber,projectTypes,secureUrl,type Project} from '../lib/projects';

type ClickEvent='visit'|'preview'|'inquiry';
function track(project:Project|undefined,event:ClickEvent){
  if(!project)return;
  void fetch('/api/click',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({project:project.slug,event}),keepalive:true}).catch(()=>{});
}
export function Inquiry({project,children,className='button primary'}:{project?:Project;children:string;className?:string}){
  const locale=useLocale();
  const message=enquiryMessage(locale,project?.name);
  const link=/^\d{10,15}$/.test(commercialNumber)?'https://wa.me/'+commercialNumber+'?text='+encodeURIComponent(message):'';
  const ref=useRef<HTMLDialogElement>(null);
  const feedback=useRef<HTMLParagraphElement>(null);
  const titleId=useId();
  if(link)return <a className={className} href={link} target="_blank" rel="noopener noreferrer" data-magnetic onClick={()=>track(project,'inquiry')}>{t(locale,children)}</a>;
  return <><button type="button" className={className} data-magnetic onClick={()=>{track(project,'inquiry');ref.current?.showModal();}}>{t(locale,children)}</button><dialog className="copy-dialog" aria-labelledby={titleId} ref={ref}><h2 id={titleId}>{t(locale,"Solicitar demonstração")}</h2><p>{t(locale,"O número comercial aguarda configuração. A mensagem da solicitação está disponível para copiar.")}</p><textarea readOnly value={message} aria-label={t(locale,"Mensagem de solicitação")}/><div className="actions"><button className="button primary" type="button" onClick={async()=>{try{await navigator.clipboard.writeText(message);if(feedback.current)feedback.current.textContent=t(locale,"Mensagem copiada.");}catch{if(feedback.current)feedback.current.textContent=t(locale,"Selecione e copie o texto da mensagem.");}}}>{t(locale,"Copiar mensagem")}</button><button className="button secondary" onClick={()=>ref.current?.close()}>{t(locale,"Fechar")}</button></div><p role="status" ref={feedback}/></dialog></>;
}
export function Visit({project,label='Abrir site original',className='button secondary'}:{project:Project;label?:string;className?:string}){
  const locale=useLocale();
  const url=secureUrl(project.url);
  return url?<a className={className} href={url} target="_blank" rel="noopener noreferrer" onClick={()=>track(project,'visit')}>{t(locale,label)}</a>:null;
}
export function Placeholder({project}:{project:Project}){
  const locale=useLocale();
  return <div className="placeholder"><span aria-hidden="true">◈</span><strong>{project.name}</strong><small>{t(locale,project.availability==='protected'?'Acesso restrito no site original':'Captura aguardando substituição')}</small></div>;
}
export function Devices({project,eager=false}:{project:Project;eager?:boolean}){
  return <div className="devices" aria-hidden="true"><div className="monitor"><div className="device-bar"><i/><i/><i/></div><div className="screen">{project.media.desktop?<img src={project.media.desktop} alt="" loading={eager?'eager':'lazy'} width="1440" height="900"/>:<Placeholder project={project}/>}</div></div>
  {project.media.mobile&&<div className="phone"><i/><img src={project.media.mobile} alt="" loading={eager?'eager':'lazy'} width="390" height="844"/></div>}</div>;
}
function Viewer({project,onClose}:{project:Project;onClose:()=>void}){
  const locale=useLocale();
  const dialog=useRef<HTMLDialogElement>(null);
  const scrollBox=useRef<HTMLDivElement>(null);
  const [mode,setMode]=useState<'desktop'|'mobile'|'full'|'live'|'video'>(project.media.full?'full':project.media.desktop?'desktop':project.media.mobile?'mobile':project.media.video?'video':'desktop');
  useEffect(()=>{dialog.current?.showModal();},[]);
  const choices=[
    ['desktop','Desktop',!!project.media.desktop],['mobile','Mobile',!!project.media.mobile],
    ['full','Página completa',!!project.media.full],['video','Vídeo',!!project.media.video],['live','Ao vivo',project.embeddable&&!!secureUrl(project.url)],
  ] as const;
  return <dialog ref={dialog} className="viewer" onClose={event=>{if(event.target===event.currentTarget)onClose();}} aria-label={t(locale,'Visualização de ')+project.name}>
    <header className="viewer-top"><div><strong>{project.name}</strong><small>{project.url}</small></div><button type="button" className="button secondary" onClick={()=>dialog.current?.close()} autoFocus>{t(locale,"Fechar")}<span aria-hidden="true">×</span></button></header>
    <div className="viewer-tools"><div className="tabs" aria-label={t(locale,"Modo de visualização")}>{choices.filter(x=>x[2]).map(([key,label])=><button key={key} type="button" aria-pressed={mode===key} onClick={()=>{setMode(key);scrollBox.current?.scrollTo(0,0);}}>{t(locale,label)}</button>)}</div><div className="actions"><Visit project={project}/><Inquiry project={project}>{t(locale,"Quero um projeto semelhante")}</Inquiry></div></div>
    <div className={'viewer-scroll mode-'+mode} ref={scrollBox}>
      {mode==='live'?<><p>{t(locale,"Se o site bloquear a janela, selecione uma captura ou abra o site original.")}</p><iframe src={secureUrl(project.url)} title={'Site '+project.name} sandbox="allow-scripts allow-forms" referrerPolicy="no-referrer"/></>:
       mode==='video'&&project.media.video?<video controls playsInline preload="metadata" src={project.media.video}/>:
       mode!=='video'&&project.media[mode]?<img src={project.media[mode]} alt={t(locale,mode==='mobile'?'Captura mobile de ':mode==='full'?'Captura completa de ':'Captura desktop de ')+project.name}/>:<Placeholder project={project}/>}
    </div>
  </dialog>;
}
export function PreviewButton({project,className='button secondary',label='Visualizar projeto'}:{project:Project;className?:string;label?:string}){
  const locale=useLocale();
  const [open,setOpen]=useState(false);
  return <><button type="button" className={className} onClick={()=>{setOpen(true);track(project,'preview');}}>{t(locale,label)}</button>{open&&<Viewer project={project} onClose={()=>setOpen(false)}/>}</>;
}
export function Gallery({projects,filters=true}:{projects:Project[];filters?:boolean}){
  const locale=useLocale();
  const [category,setCategory]=useState('Todos');
  const categories=['Todos',...categoriesFrom(projects)];
  const visible=projects.filter(p=>category==='Todos'||p.categories.includes(category)).sort((a,b)=>Number(b.slug==='right-builder')-Number(a.slug==='right-builder'));
  return <>
    {filters&&<div className="filters" aria-label={t(locale,"Filtrar projetos")}>{categories.map(c=><button type="button" key={c} aria-pressed={category===c} onClick={()=>setCategory(c)}>{t(locale,c)}</button>)}</div>}
    {!visible.length&&<p className="muted">{t(locale,"Nenhum projeto disponível nesta seleção.")}</p>}
    <div className="project-grid" key={category}>{visible.map((p)=>{
      const international=p.categories.includes('Reino Unido');
      const spotlight=p.slug==='right-builder';
      const index=visible.indexOf(p)+1;
      return <article className={spotlight?"project-card international-project":"project-card"} key={p.slug}>
        <div className="project-art"><Devices project={p}/>
          {p.media.full&&<div className="project-reel" aria-hidden="true"><img src={p.media.full} alt="" loading="lazy"/></div>}
          <span className="project-index">{String(index).padStart(2,'0')}</span>
          {international&&<span className="international-ribbon"><span aria-hidden="true">🇬🇧</span> {t(locale,p.slug==='fabio-barber-shop'?'Londres · Reino Unido':'Reino Unido')}</span>}
          <PreviewButton project={p} className="button card-preview" label={t(locale,"Ver prévia")}/>
        </div>
        <div className="project-copy">{international&&<p className="international-kicker">{t(locale,spotlight?"PROJETO INTERNACIONAL EM DESTAQUE":"PROJETO INTERNACIONAL")}</p>}<div className="metadata"><span>{t(locale,p.segment)}</span><span>{t(locale,projectTypes[p.kind])}</span></div><h3><Link href={'/projetos/'+p.slug}>{international&&<span aria-hidden="true">🇬🇧 </span>}{t(locale,p.name)}</Link></h3><p>{t(locale,p.description)}</p>
          <div className="actions"><Link className="button secondary" href={'/projetos/'+p.slug}>{t(locale,"Ver projeto")}</Link><Visit project={p} label={t(locale,"Visitar site")} className="text-link"/><Inquiry project={p} className="text-link">{t(locale,"Solicitar semelhante")}</Inquiry></div>
        </div>
      </article>;
    })}</div>
  </>;
}
export function Showcase({projects}:{projects:Project[]}){
  const locale=useLocale();
  const entries=(projects.filter(x=>x.media.desktop).length?projects.filter(x=>x.media.desktop):projects).slice(0,4);
  const ref=useRef<HTMLElement>(null);
  const [frame,setFrame]=useState(0);
  const reduceMotion=useReducedMotion();
  const {scrollYProgress}=useScroll({target:ref,offset:['start start','end end']});
  useMotionValueEvent(scrollYProgress,'change',progress=>{
    if(!entries.length||reduceMotion)return;
    ref.current?.style.setProperty('--reel-progress', String(progress));
    setFrame(Math.min(entries.length-1,Math.floor(progress*entries.length)));
  });
  const project=entries[frame];
  if(!project)return null;
  return <section ref={ref} className="showcase" aria-label={t(locale,"Exposição de projetos em desktop e mobile")}><div className="showcase-stage"><div className="shell">
    <p className="eyebrow">{t(locale,"DESKTOP E MOBILE")}</p>
    <h2>{t(locale,"Design em movimento.")}</h2>
    <div className="showcase-devices" key={project.slug}><Devices project={project}/></div>
    <div className="showcase-controls"><p>{t(locale,project.name)}</p><div className="tabs" aria-label={t(locale,"Escolher projeto")}>{entries.map((x,i)=><button key={x.slug} type="button" aria-label={x.name} aria-pressed={i===frame} onClick={()=>setFrame(i)}>{String(i+1).padStart(2,'0')}</button>)}</div></div>
  </div></div></section>;
}
export function MotionLayer(){
  const dot=useRef<HTMLDivElement>(null);
  useEffect(()=>{
    const reduced=matchMedia('(prefers-reduced-motion: reduce)');
    const fine=matchMedia('(pointer:fine)');
    const root=document.documentElement;
    let raf=0;
    function pointer(event:PointerEvent){
      if(reduced.matches||!fine.matches)return;
      if(dot.current){
        dot.current.style.transform='translate3d('+(event.clientX+7)+'px,'+(event.clientY+8)+'px,0)';
        dot.current.style.opacity='1';
      }
      const hero=document.querySelector<HTMLElement>('.hero');
      if(hero){
        const box=hero.getBoundingClientRect();
        if(event.clientY>=box.top&&event.clientY<=box.bottom){
          hero.style.setProperty('--glow-x',(event.clientX-box.left)+'px');
          hero.style.setProperty('--glow-y',(event.clientY-box.top)+'px');
        }
      }
      const target=event.target instanceof Element?event.target.closest<HTMLElement>('[data-magnetic]'):null;
      if(target){
        const box=target.getBoundingClientRect();
        target.style.setProperty('--mag-x',((event.clientX-(box.left+box.width/2))*.11)+'px');
        target.style.setProperty('--mag-y',((event.clientY-(box.top+box.height/2))*.14)+'px');
      }
    }
    function leave(event:PointerEvent){
      if(!event.relatedTarget&&dot.current)dot.current.style.opacity='0';
      const target=event.target instanceof Element?event.target.closest<HTMLElement>('[data-magnetic]'):null;
      if(target&&!(event.relatedTarget instanceof Node&&target.contains(event.relatedTarget))){
        target.style.removeProperty('--mag-x');target.style.removeProperty('--mag-y');
      }
    }
    function scroll(){
      if(raf)return;
      raf=requestAnimationFrame(()=>{raf=0;root.style.setProperty('--progress',String(window.scrollY/Math.max(1,root.scrollHeight-window.innerHeight)));});
    }
    document.addEventListener('pointermove',pointer);document.addEventListener('pointerout',leave);window.addEventListener('scroll',scroll,{passive:true});scroll();
    return()=>{cancelAnimationFrame(raf);document.removeEventListener('pointermove',pointer);document.removeEventListener('pointerout',leave);window.removeEventListener('scroll',scroll);};
  },[]);
  return <><div className="page-progress" aria-hidden="true"/><div className="pointer-light" ref={dot} aria-hidden="true"/></>;
}

const servedCountries=[['Brasil','🇧🇷'],['Reino Unido','🇬🇧'],['Itália','🇮🇹'],['Estados Unidos','🇺🇸'],['Canadá','🇨🇦'],['Emirados Árabes Unidos','🇦🇪']] as const;
export function CountryMarquee(){
  const locale=useLocale();
  const [paused,setPaused]=useState(false);
  return <section className={'country-marquee'+(paused?' is-paused':'')} aria-label={t(locale,"Países atendidos pela AXYRON")}>
    <div className="country-label"><span aria-hidden="true" className="country-signal"/> <span>{t(locale,"Presença global")}</span></div>
    <div className="country-window"><div className="country-track">
      {[0,1].map(copy=><ul key={copy} className="country-group" aria-hidden={copy===1?true:undefined}>{servedCountries.map(([name,flag])=><li key={name}><span>{t(locale,name)}</span><span className="country-flag" aria-hidden="true">{flag}</span><span className="country-separator" aria-hidden="true">•</span></li>)}</ul>)}
    </div></div>
    <button className="country-pause" type="button" onClick={()=>setPaused(v=>!v)} aria-label={t(locale,paused?'Retomar movimento da faixa de países':'Pausar movimento da faixa de países')}>{paused?'▶':'Ⅱ'}</button>
  </section>;
}

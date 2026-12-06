'use client';
import {useEffect,useRef,useState} from 'react';
import type {Locale} from '../lib/i18n';

const headlines:Record<Locale,readonly (readonly [string,string])[]>={
 'pt-BR':[
  ['Não criamos apenas sites.','Criamos experiências digitais.'],
  ['Não apenas automatizamos.','Transformamos operações.'],
  ['Não entregamos apenas sistemas.','Conectamos negócios ao futuro.'],
  ['Não seguimos padrões.','Elevamos o digital.']
 ],
 'en-GB':[
  ["We don't just build websites.",'We create digital experiences.'],
  ["We don't just automate.",'We transform operations.'],
  ["We don't just deliver systems.",'We connect businesses to the future.'],
  ["We don't follow standards.",'We elevate the digital experience.']
 ],
 'es-ES':[
  ['No solo creamos sitios web.','Creamos experiencias digitales.'],
  ['No solo automatizamos.','Transformamos operaciones.'],
  ['No solo entregamos sistemas.','Conectamos negocios con el futuro.'],
  ['No seguimos estándares.','Elevamos lo digital.']
 ]
};
type Phase='initial'|'type-first'|'type-second'|'hold'|'erase-second'|'erase-first'|'gap';
type Frame={index:number;first:number;second:number;phase:Phase};
const size=(s:string)=>Array.from(s).length;
export function TypewriterTitle({locale}:{locale:Locale}){
 const pairs=headlines[locale];
 const root=useRef<HTMLDivElement>(null);
 // Measure all translated secondary phrases at the same reference size.
 // Fit once per container width, not once per typed character.
 useEffect(()=>{
  const row=root.current?.querySelector<HTMLElement>('.hero-type-secondary');
  if(!row)return;
  let previousWidth=0;
  const fit=()=>{
   const width=row.clientWidth;
   if(!width||width===previousWidth)return;
   previousWidth=width;
   const measures=Array.from(row.querySelectorAll<HTMLElement>('.hero-type-measure'));
   const longest=Math.max(...measures.map(el=>el.getBoundingClientRect().width),1);
   const fitted=Math.floor((Math.max(1,width-14)/longest)*10000)/100;
   row.style.setProperty('--hero-type-fit',fitted+'px');
  };
  fit();
  const observer=new ResizeObserver(fit);
  observer.observe(row);
  return()=>observer.disconnect();
 },[locale]);
 const [visible,setVisible]=useState(false),[reduced,setReduced]=useState(false),[tabVisible,setTabVisible]=useState(true),[paused,setPaused]=useState(false);
 const [frame,setFrame]=useState<Frame>({index:0,first:size(pairs[0][0]),second:size(pairs[0][1]),phase:'initial'});
 useEffect(()=>{
  const media=window.matchMedia('(prefers-reduced-motion: reduce)');
  const updateMotion=()=>setReduced(media.matches);
  const updateTab=()=>setTabVisible(!document.hidden);
  updateMotion();updateTab();
  media.addEventListener('change',updateMotion);document.addEventListener('visibilitychange',updateTab);
  const observer=new IntersectionObserver(([entry])=>setVisible(entry.isIntersecting),{threshold:0});
  if(root.current)observer.observe(root.current);
  return()=>{observer.disconnect();media.removeEventListener('change',updateMotion);document.removeEventListener('visibilitychange',updateTab);};
 },[]);
 useEffect(()=>{
  if(!visible||!tabVisible||paused||reduced)return;
  const delay=frame.phase==='initial'?180:frame.phase==='hold'?3500:frame.phase==='gap'?240:frame.phase.startsWith('erase')?24:frame.phase==='type-first'?38:46;
  const timer=window.setTimeout(()=>setFrame(f=>{
   const a=size(pairs[f.index][0]),b=size(pairs[f.index][1]);
   switch(f.phase){
    case 'initial':return {index:0,first:0,second:0,phase:'type-first'};
    case 'type-first':{const n=Math.min(a,f.first+1);return {...f,first:n,phase:n===a?'type-second':'type-first'};}
    case 'type-second':{const n=Math.min(b,f.second+1);return {...f,second:n,phase:n===b?'hold':'type-second'};}
    case 'hold':return {...f,phase:'erase-second'};
    case 'erase-second':{const n=Math.max(0,f.second-1);return {...f,second:n,phase:n===0?'erase-first':'erase-second'};}
    case 'erase-first':{const n=Math.max(0,f.first-1);return {...f,first:n,phase:n===0?'gap':'erase-first'};}
    case 'gap':return {index:(f.index+1)%pairs.length,first:0,second:0,phase:'type-first'};
   }
  }),delay);
  return()=>window.clearTimeout(timer);
 },[frame,visible,tabVisible,paused,reduced,pairs]);
 const pair=reduced?pairs[0]:pairs[frame.index];
 const shown=reduced?pair:([Array.from(pair[0]).slice(0,frame.first).join(''),Array.from(pair[1]).slice(0,frame.second).join('')] as const);
 const phase=reduced?'hold':frame.phase;
 const cursorFirst=phase==='type-first'||phase==='erase-first'||phase==='gap';
 const label=locale==='pt-BR'?(paused?'Retomar animação do título':'Pausar animação do título'):locale==='en-GB'?(paused?'Resume headline animation':'Pause headline animation'):(paused?'Reanudar animación del título':'Pausar animación del título');
 function toggle(){if(!paused){setFrame(f=>({...f,first:size(pairs[f.index][0]),second:size(pairs[f.index][1]),phase:'hold'}));}setPaused(v=>!v);}
 return <div className="hero-type-title" ref={root} data-paused={paused||reduced||!visible||!tabVisible} data-phase={phase} data-pair={reduced?0:frame.index}>
  <h1 aria-label={pairs[0].join(' ')}>
   <span className="hero-type-lines" aria-hidden="true">
    {([0,1] as const).map(line=><span key={line} className={'hero-type-row '+(line===0?'hero-type-primary':'hero-type-secondary')}>
     {pairs.map(p=><span className="hero-type-measure" key={p[line]}>{p[line]}<i/></span>)}
     <span className="hero-type-live"><span className="hero-type-text">{shown[line]}</span><i className={'hero-type-cursor'+((line===0)===cursorFirst?' is-active':'')}/></span>
    </span>)}
   </span>
  </h1>
  {!reduced&&<button className="hero-type-pause" type="button" aria-label={label} title={label} aria-pressed={paused} onClick={toggle}>{paused?'▶':'Ⅱ'}</button>}
 </div>;
}

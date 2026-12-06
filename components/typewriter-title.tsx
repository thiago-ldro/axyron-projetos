'use client';
import {useEffect,useRef,useState} from 'react';
import type {Locale} from '../lib/i18n';

type Phase='hold'|'erase'|'type'|'gap';
type Frame={index:number;length:number;phase:Phase};
export function TypewriterTitle({locale,pretitle,first,second,phrases}:{locale:Locale;pretitle:string;first:string;second:string;phrases:readonly [string,string]}){
 const root=useRef<HTMLDivElement>(null);
 const [visible,setVisible]=useState(false),[reduced,setReduced]=useState(false),[tabVisible,setTabVisible]=useState(true),[paused,setPaused]=useState(false);
 const [frame,setFrame]=useState<Frame>({index:0,length:Array.from(phrases[0]).length,phase:'hold'});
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
 const text=phrases[frame.index];
 const chars=Array.from(text);
 useEffect(()=>{
  if(!visible||!tabVisible||paused||reduced)return;
  const delay=frame.phase==='hold'?3400:frame.phase==='erase'?42:frame.phase==='gap'?260:78;
  const timer=window.setTimeout(()=>{
   setFrame(current=>{
    const size=Array.from(phrases[current.index]).length;
    if(current.phase==='hold')return {...current,phase:'erase'};
    if(current.phase==='erase')return current.length>1?{...current,length:current.length-1}:{index:current.index,length:0,phase:'gap'};
    if(current.phase==='gap')return {index:(current.index+1)%phrases.length,length:0,phase:'type'};
    const length=Math.min(size,current.length+1);
    return {...current,length,phase:length===size?'hold':'type'};
   });
  },delay);
  return()=>window.clearTimeout(timer);
 },[frame,visible,tabVisible,paused,reduced,phrases]);
 const displayed=reduced?phrases[0]:chars.slice(0,frame.length).join('');
 const label=locale==='pt-BR'?(paused?'Retomar animação do título':'Pausar animação do título'):locale==='en-GB'?(paused?'Resume headline animation':'Pause headline animation'):(paused?'Reanudar animación del título':'Pausar animación del título');
 return <div className="hero-type-title" ref={root} data-paused={paused||reduced||!visible||!tabVisible}>
  <h1 aria-label={pretitle+' '+first+' '+second+' '+phrases[0]}>
   <span className="hero-pretitle">{pretitle}</span>
   <span className="hero-type-lines" aria-hidden="true">
    <span className="hero-fixed-line">{first}</span>
    <span className="hero-fixed-line">{second}</span>
    <span className="hero-typed-line">
     {phrases.map(phrase=><span className="hero-type-measure" key={phrase}>{phrase}<i/></span>)}
     <span className="hero-type-live" data-phrase={reduced?0:frame.index} data-phase={reduced?'hold':frame.phase}>{displayed}<i className="hero-type-cursor"/></span>
    </span>
   </span>
  </h1>
  {!reduced&&<button className="hero-type-pause" type="button" aria-label={label} title={label} aria-pressed={paused} onClick={()=>setPaused(v=>!v)}>{paused?'▶':'Ⅱ'}</button>}
 </div>;
}

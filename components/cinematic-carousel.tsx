'use client';
import Link from 'next/link';
import {useEffect,useRef,useState,type RefObject} from 'react';
import {useReducedMotion} from 'motion/react';
import {useLocale} from './language';
import {t} from '../lib/i18n';
import {local,capabilities} from '../lib/cinematic-content';
import type {Project} from '../lib/projects';
import {Devices,PreviewButton,Visit} from './portfolio';
export function useVisible(ref:RefObject<HTMLElement|null>){
 const [visible,setVisible]=useState(false);
 useEffect(()=>{const el=ref.current;if(!el)return;const observer=new IntersectionObserver(([entry])=>setVisible(entry.isIntersecting),{threshold:.1});observer.observe(el);return()=>observer.disconnect();},[ref]);
 return visible;
}
export function HeroCount({value}:{value:number}){
 const ref=useRef<HTMLSpanElement>(null), visible=useVisible(ref), reduced=useReducedMotion();
 const [count,setCount]=useState(value);
 const animated=useRef(false);
 useEffect(()=>{if(!visible||reduced||animated.current)return;animated.current=true;let raf=0;const start=performance.now();function frame(now:number){const p=Math.min(1,(now-start)/850);setCount(Math.round(value*(1-(1-p)**3)));if(p<1)raf=requestAnimationFrame(frame);}raf=requestAnimationFrame(frame);return()=>{cancelAnimationFrame(raf);setCount(value);};},[visible,reduced,value]);
 return <span ref={ref}><span aria-hidden="true">{String(visible?count:value).padStart(2,'0')}</span><span className="cinema-sr">{value}</span></span>;
}
export function CinematicCarousel({projects}:{projects:Project[]}){
 const locale=useLocale(), l=(pt:string,en:string,es:string)=>local(locale,[pt,en,es]);
 const entries=[...projects].sort((a,b)=>Number(b.slug==='right-builder')-Number(a.slug==='right-builder'));
 const n=entries.length;
 const [index,setIndex]=useState(0),[paused,setPaused]=useState(false),[interacting,setInteracting]=useState(false);
 const stage=useRef<HTMLElement>(null), touch=useRef<{x:number;y:number}|null>(null);
 const visible=useVisible(stage), reduced=useReducedMotion();
 const move=(delta:number)=>{if(n)setIndex(i=>(i+delta+n)%n);};
 useEffect(()=>{if(n<2||!visible||paused||interacting||reduced)return;const timer=setInterval(()=>{if(!document.hidden)setIndex(i=>(i+1)%n);},5700);return()=>clearInterval(timer);},[n,visible,paused,interacting,reduced]);
 const p=entries[index%n];if(!p)return null;
 const slots=n>2?[-1,0,1]:n===2?[0,1]:[0];
 return <section ref={stage} className="cinema-carousel" data-paused={paused||!!reduced} aria-label={l('Vitrine de projetos','Project showcase','Vitrina de proyectos')} onMouseEnter={()=>setInteracting(true)} onMouseLeave={()=>setInteracting(false)} onFocusCapture={()=>setInteracting(true)} onBlurCapture={e=>{if(!e.currentTarget.contains(e.relatedTarget as Node))setInteracting(false);}} onKeyDown={e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();move(e.key==='ArrowLeft'?-1:1);}}}>
  <div className="cinema-carousel-stage" onTouchStart={e=>{touch.current={x:e.touches[0].clientX,y:e.touches[0].clientY};}} onTouchEnd={e=>{const start=touch.current;touch.current=null;if(!start)return;const dx=e.changedTouches[0].clientX-start.x,dy=e.changedTouches[0].clientY-start.y;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.3){setPaused(true);move(dx<0?1:-1);}}}>
   {slots.map(offset=>{const item=entries[(index+offset+n)%n];return <div key={item.slug} className={'cinema-slide '+(offset===0?'center':offset<0?'left':'right')} aria-hidden={offset!==0}><div className="cinema-slide-surface"><Devices project={item} eager={offset===0&&index===0}/></div></div>;})}
  </div>
  <div className="shell cinema-carousel-controls">
   <button type="button" className="cinema-round cinema-prev" aria-label={l('Projeto anterior','Previous project','Proyecto anterior')} disabled={n<2} onClick={()=>move(-1)}>←</button>
   <div className="cinema-current" aria-live={paused||interacting?'polite':'off'}><small>{t(locale,p.segment)}</small><h2><Link href={'/projetos/'+p.slug}>{t(locale,p.name)}</Link></h2><div className="cinema-project-actions"><PreviewButton project={p} className="text-link" label="Ver prévia"/><Visit project={p} className="text-link" label="Visitar site"/></div></div>
   <button type="button" className="cinema-round cinema-next" aria-label={l('Próximo projeto','Next project','Siguiente proyecto')} disabled={n<2} onClick={()=>move(1)}>→</button>
  </div>
  <div className="cinema-carousel-bottom"><div className="cinema-bars" role="group" aria-label={t(locale,'Escolher projeto')}>{entries.map((item,i)=><button key={item.slug} type="button" aria-label={item.name} aria-pressed={i===index} onClick={()=>{setPaused(true);setIndex(i);}}><i/></button>)}</div><button type="button" className="cinema-round cinema-play" disabled={!!reduced} aria-label={l(paused?'Reproduzir carrossel':'Pausar carrossel',paused?'Play carousel':'Pause carousel',paused?'Reproducir carrusel':'Pausar carrusel')} onClick={()=>setPaused(v=>!v)}>{paused||reduced?'▶':'Ⅱ'}</button></div>
 </section>;
}
export function CapabilityMarquee(){
 const locale=useLocale(),ref=useRef<HTMLElement>(null),visible=useVisible(ref);
 const [paused,setPaused]=useState(false);
 return <section ref={ref} className="cinema-marquee" data-running={visible&&!paused} aria-label={local(locale,['Áreas de atuação','Capabilities','Áreas de actuación'])}><div className="cinema-marquee-window"><div className="cinema-marquee-track">{[0,1].map(copy=><div key={copy} className="cinema-marquee-copy" aria-hidden={copy===1?true:undefined}>{capabilities.map(c=><span key={c[0]}>{local(locale,c)}<i aria-hidden="true">◆</i></span>)}</div>)}</div></div><button className="cinema-round" type="button" aria-label={local(locale,paused?['Retomar faixa','Resume ticker','Reanudar banda']:['Pausar faixa','Pause ticker','Pausar banda'])} onClick={()=>setPaused(v=>!v)}>{paused?'▶':'Ⅱ'}</button></section>;
}

'use client';
import {useEffect,useRef,type ReactNode} from 'react';

const clamp=(v:number)=>Math.max(0,Math.min(1,v));
export function DigitalImmersion({children}:{children:ReactNode}){
 const root=useRef<HTMLDivElement>(null);
 const gate=useRef<HTMLDivElement>(null);
 useEffect(()=>{
  const el=root.current,portal=gate.current;
  if(!el||!portal)return;
  const featured=el.querySelector<HTMLElement>('.featured-showcase');
  if(!featured)return;
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
  let frame=0,visible=false;
  function paint(){
   frame=0;
   if(reduced.matches||!visible||!el||!portal||!featured)return;
   const vh=window.innerHeight;
   const r=portal.getBoundingClientRect(),f=featured.getBoundingClientRect();
   const p=clamp((vh*.91-r.top)/(vh*.73+r.height*.42));
   const z=clamp((vh*.94-f.top)/(vh*.63+Math.min(f.height,260)*.26));
   const envelope=Math.sin(Math.PI*p);
   const mobile=window.innerWidth<=690;
   el.style.setProperty('--portal-scale',String(.64+p*(mobile?1.7:2.3)));
   el.style.setProperty('--portal-fade',String(Math.min(1,p*3.5)*(1-clamp((p-.76)/.24))));
   el.style.setProperty('--portal-energy',String(envelope));
   el.style.setProperty('--portal-travel',(-90+180*p)+'px');
   el.style.setProperty('--portal-turn',(p*22)+'deg');
   el.style.setProperty('--zoom-scale',String((mobile?.87:.76)+z*(mobile?.13:.24)));
   el.style.setProperty('--zoom-lift',((1-z)*(mobile?18:42))+'px');
   el.style.setProperty('--zoom-tilt',((1-z)*(mobile?4:13))+'deg');
   el.style.setProperty('--zoom-glow',String(z));
   el.dataset.motionReady='true';
  }
  function queue(){if(visible&&!reduced.matches&&!frame)frame=requestAnimationFrame(paint);}
  const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;if(visible)queue();else if(frame){cancelAnimationFrame(frame);frame=0;}},{rootMargin:'120px 0px'});
  observer.observe(el);
  function motionChange(){if(reduced.matches){delete el!.dataset.motionReady;for(const name of ['--portal-scale','--portal-fade','--portal-energy','--portal-travel','--portal-turn','--zoom-scale','--zoom-lift','--zoom-tilt','--zoom-glow'])el!.style.removeProperty(name);if(frame){cancelAnimationFrame(frame);frame=0;}}else queue();}
  window.addEventListener('scroll',queue,{passive:true});
  window.addEventListener('resize',queue);
  reduced.addEventListener('change',motionChange);
  return()=>{observer.disconnect();cancelAnimationFrame(frame);window.removeEventListener('scroll',queue);window.removeEventListener('resize',queue);reduced.removeEventListener('change',motionChange);delete el.dataset.motionReady;};
 },[]);
 return <div ref={root} className="digital-immersion">
  <div ref={gate} className="immersion-gate" aria-hidden="true">
   <div className="immersion-grid"/>
   <div className="immersion-portal">
    <svg viewBox="0 0 640 320" fill="none" className="portal-art">
     <defs>
      <radialGradient id="immersion-halo"><stop stopColor="#7bb5ff" stopOpacity=".35"/><stop offset=".42" stopColor="#245bff" stopOpacity=".16"/><stop offset="1" stopColor="#245bff" stopOpacity="0"/></radialGradient>
      <linearGradient id="immersion-arc" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#153b9a" stopOpacity=".2"/><stop offset=".45" stopColor="#a6e3ff"/><stop offset=".7" stopColor="#4e8cff"/><stop offset="1" stopColor="#163b95" stopOpacity=".25"/></linearGradient>
     </defs>
     <ellipse cx="320" cy="160" rx="308" ry="152" fill="url(#immersion-halo)"/>
     <g stroke="url(#immersion-arc)" className="portal-rings">
      <ellipse cx="320" cy="160" rx="122" ry="72" strokeWidth="2"/>
      <ellipse cx="320" cy="160" rx="164" ry="98" strokeWidth="1.5" strokeDasharray="92 13 19 12"/>
      <ellipse cx="320" cy="160" rx="210" ry="124" strokeWidth="1" strokeDasharray="5 13"/>
      <ellipse cx="320" cy="160" rx="260" ry="147" strokeWidth="1.5" strokeDasharray="130 36 42 20"/>
     </g>
     <g stroke="#6eafff" opacity=".6"><path d="M10 160H114L152 138H198M630 160H526L488 182H442M320 4V46M320 274V316M99 27L181 81M541 293L459 239M541 27L459 81M99 293L181 239"/></g>
     <g fill="#b7e8ff">{[[114,160],[526,160],[181,81],[459,239],[320,46],[320,274],[459,81],[181,239]].map(([x,y])=><circle key={x+'-'+y} cx={x} cy={y} r="2.2"/>)}</g>
     <path d="M295 187L320 132L345 187M304 169H336" stroke="#d0edff" strokeWidth="4.4" strokeLinecap="square" strokeLinejoin="round"/>
     <circle cx="350" cy="187" r="3" fill="#75abff"/>
    </svg>
   </div>
   <div className="immersion-scan"/>
   <div className="immersion-caption"><i/> AXYRON · DIGITAL EXPERIENCE</div>
   <div className="immersion-exit"/>
  </div>
  <div className="immersion-content">{children}</div>
 </div>;
}

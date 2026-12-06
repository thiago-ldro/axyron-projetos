'use client';
import {useEffect,useRef,type ReactNode} from 'react';
const clamp=(v:number)=>Math.max(0,Math.min(1,v));
export function DigitalImmersion({children}:{children:ReactNode}){
 const root=useRef<HTMLDivElement>(null);
 useEffect(()=>{
  const el=root.current;
  if(!el)return;
  const featured=el.querySelector<HTMLElement>('.featured-showcase');
  if(!featured)return;
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
  let frame=0,visible=false;
  function paint(){
   frame=0;
   if(reduced.matches||!visible||!el||!featured)return;
   const vh=window.innerHeight,f=featured.getBoundingClientRect();
   const z=clamp((vh*.94-f.top)/(vh*.63+Math.min(f.height,260)*.26));
   const mobile=window.innerWidth<=690;
   el.style.setProperty('--zoom-scale',String((mobile?.87:.76)+z*(mobile?.13:.24)));
   el.style.setProperty('--zoom-lift',((1-z)*(mobile?18:42))+'px');
   el.style.setProperty('--zoom-tilt',((1-z)*(mobile?4:13))+'deg');
   el.style.setProperty('--zoom-glow',String(z));
   el.dataset.motionReady='true';
  }
  function queue(){if(visible&&!reduced.matches&&!frame)frame=requestAnimationFrame(paint);}
  const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;if(visible)queue();else if(frame){cancelAnimationFrame(frame);frame=0;}},{rootMargin:'120px 0px'});
  observer.observe(el);
  function motionChange(){if(reduced.matches){delete el!.dataset.motionReady;for(const name of ['--zoom-scale','--zoom-lift','--zoom-tilt','--zoom-glow'])el!.style.removeProperty(name);if(frame){cancelAnimationFrame(frame);frame=0;}}else queue();}
  window.addEventListener('scroll',queue,{passive:true});
  window.addEventListener('resize',queue);
  reduced.addEventListener('change',motionChange);
  return()=>{observer.disconnect();cancelAnimationFrame(frame);window.removeEventListener('scroll',queue);window.removeEventListener('resize',queue);reduced.removeEventListener('change',motionChange);delete el.dataset.motionReady;};
 },[]);
 return <div ref={root} className="digital-immersion">
  <div className="immersion-content">{children}</div>
 </div>;
}

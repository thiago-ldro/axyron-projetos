'use client';
import {useEffect,useRef,type ReactNode} from 'react';
const clamp=(v:number)=>Math.max(0,Math.min(1,v));
export function DigitalImmersion({children}:{children:ReactNode}){
 const root=useRef<HTMLDivElement>(null);
 const gate=useRef<HTMLDivElement>(null);
 useEffect(()=>{
  const el=root.current,stage=gate.current;
  if(!el||!stage)return;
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
  const logoObserver=new IntersectionObserver(([entry])=>{stage.dataset.logoVisible=String(entry.isIntersecting);});
  observer.observe(el);logoObserver.observe(stage);
  function motionChange(){if(reduced.matches){delete el!.dataset.motionReady;for(const name of ['--zoom-scale','--zoom-lift','--zoom-tilt','--zoom-glow'])el!.style.removeProperty(name);if(frame){cancelAnimationFrame(frame);frame=0;}}else queue();}
  window.addEventListener('scroll',queue,{passive:true});
  window.addEventListener('resize',queue);
  reduced.addEventListener('change',motionChange);
  return()=>{observer.disconnect();logoObserver.disconnect();cancelAnimationFrame(frame);window.removeEventListener('scroll',queue);window.removeEventListener('resize',queue);reduced.removeEventListener('change',motionChange);delete el.dataset.motionReady;};
 },[]);
 return <div ref={root} className="digital-immersion">
  <div ref={gate} className="glass-logo-stage" aria-hidden="true">
   <div className="glass-logo-aura"/>
   <div className="glass-logo-rotor">
    {[-4,-3,-2,-1,0,1,2,3,4].map((depth)=><img key={depth} className={'glass-logo-layer'+(Math.abs(depth)===4?' glass-logo-face':'')} src="/axyron-glass-symbol.svg" alt="" width="273" height="199" decoding="async" style={{transform:'translateZ('+depth*1.7+'px)'}}/>)}
   </div>
  </div>
  <div className="immersion-content">{children}</div>
 </div>;
}

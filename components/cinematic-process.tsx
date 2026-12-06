'use client';
import {useEffect,useRef,useState,type CSSProperties} from 'react';
import {useReducedMotion} from 'motion/react';
import {useLocale} from './language';
import {local,modes,story,type Copy} from '../lib/cinematic-content';
import {useVisible} from './cinematic-carousel';

function Flow({labels,progress}:{labels:readonly Copy[];progress:number}){
 const locale=useLocale();
 const active=Math.min(labels.length-1,Math.floor(progress*(labels.length-1)+.001));
 return <div className="cinema-flow" role="list" aria-label={local(locale,['Fluxo demonstrativo','Example workflow','Flujo demostrativo'])}>{labels.map((label,i)=><div className="cinema-flow-unit" key={label[0]} role="listitem">
  <div className={'cinema-node '+(i<=active?'lit':'')}><span className="node-symbol" aria-hidden="true">{['◇','▤','⌘','▥','✓'][i]}</span><span>{local(locale,label)}</span></div>
  {i<labels.length-1&&<svg className={'cinema-connector '+(i<active?'lit':'')} viewBox="0 0 48 12" preserveAspectRatio="none" aria-hidden="true"><path d="M0 6H45M40 2L46 6 40 10" fill="none" stroke="currentColor" strokeWidth="1.3"/><path className="cinema-flow-energy" d="M0 6H45" fill="none" strokeWidth="2" strokeDasharray="12 36"/></svg>}
 </div>)}</div>;
}
function WebsiteDemo({step}:{step:number}){
 const locale=useLocale(),l=(pt:string,en:string,es:string)=>local(locale,[pt,en,es]);
 return <div className={'demo-web demo-phase-'+step} aria-hidden="true">
  <div className="demo-browser"><div className="demo-chrome"><i/><i/><i/><span>axyron.ia / {l('experiência','experience','experiencia')}</span></div><div className="demo-web-page"><div className="demo-web-nav"><b>AXYRON<span>.IA</span></b><i/><i/><i/></div><div className="demo-web-main"><div><span className="demo-wire short"/><strong>{l('Ideias que ganham vida.','Ideas brought to life.','Ideas que cobran vida.')}</strong><div className="demo-wire"/><div className="demo-wire medium"/><b className="demo-mini-cta">{l('Conheça','Explore','Explora')} →</b></div><div className="demo-web-image"><div className="demo-orb"/><div className="demo-orb ring"/></div></div><div className="demo-web-tiles"><i/><i/><i/></div></div></div>
  <div className="demo-phone"><i/><b>AXYRON.IA</b><div className="demo-phone-orb"/><span>{l('Experiências digitais','Digital experiences','Experiencias digitales')}</span><i/><i/></div>
 </div>;
}
function SystemsDemo({step}:{step:number}){
 const locale=useLocale(),l=(pt:string,en:string,es:string)=>local(locale,[pt,en,es]);
 return <div className={'demo-dashboard demo-phase-'+step} aria-hidden="true"><aside><b>AX<span>.IA</span></b>{[0,1,2,3].map(i=><i key={i}/>)}</aside><div className="demo-dashboard-main"><div className="demo-dashboard-head"><strong>{l('Visão geral','Overview','Vista general')}</strong><small>{l('Dados de exemplo','Sample data','Datos de ejemplo')}</small></div><div className="demo-kpis">{[[l('Tarefas','Tasks','Tareas'),'24'],[l('Processos','Processes','Procesos'),'08'],[l('Concluídos','Completed','Completados'),'16']].map(([name,n])=><div key={name}><small>{name}</small><b>{n}</b></div>)}</div><div className="demo-dashboard-grid"><div className="demo-chart"><small>{l('Atividade','Activity','Actividad')}</small><div>{[28,50,40,72,59,88,78].map((h,i)=><i key={i} style={{'--bar-height':h+'%','--delay':i*65+'ms'} as CSSProperties}/>)}</div></div><div className="demo-table"><small>{l('Operação','Operations','Operación')}</small>{[l('Comercial','Sales','Comercial'),l('Projetos','Projects','Proyectos'),l('Gestão','Management','Gestión')].map(s=><div key={s}>{s}<i/></div>)}</div></div></div></div>;
}
function AutomationDemo({step}:{step:number}){
 const locale=useLocale(),l=(pt:string,en:string,es:string)=>local(locale,[pt,en,es]);
 const labels=[l('Solicitação recebida','Request received','Solicitud recibida'),l('Informações processadas','Information processed','Información procesada'),l('CRM atualizado','CRM updated','CRM actualizado')];
 return <div className="demo-automation" aria-hidden="true"><div className="demo-terminal"><div className="demo-chrome"><i/><i/><i/><span>AXYRON · {l('AUTOMAÇÃO','AUTOMATION','AUTOMATIZACIÓN')}</span></div>{labels.map((label,i)=><div key={label} className={'demo-log '+(i<=step?'lit':'')}><span>{i<=step?'✓':'○'}</span><b>{label}</b><small>{i<=step?l('Concluído','Done','Completado'):l('Aguardando','Pending','Pendiente')}</small></div>)}</div><div className={'demo-notification '+(step===2?'lit':'')}><span>✓</span><div><b>{l('Fluxo concluído','Workflow complete','Flujo completado')}</b><small>{l('Atendimento pronto para continuar.','Support ready to continue.','Atención lista para continuar.')}</small></div></div></div>;
}
export function ProcessExperience(){
 const locale=useLocale(),l=(pt:string,en:string,es:string)=>local(locale,[pt,en,es]);
 const ref=useRef<HTMLElement>(null),visible=useVisible(ref),reduced=useReducedMotion();
 const [mode,setMode]=useState(0),[step,setStep]=useState(0),[paused,setPaused]=useState(false),[run,setRun]=useState(0);
 const selected=modes[mode];
 useEffect(()=>{if(!visible||paused||reduced||step===2)return;const timer=setTimeout(()=>{if(!document.hidden)setStep(s=>Math.min(s+1,2));},3100);return()=>clearTimeout(timer);},[visible,paused,reduced,step,mode,run]);
 return <section id="como-funciona" ref={ref} className="section cinema-process" aria-labelledby="process-title">
  <div className="shell cinema-centered">
   <p className="cinema-kicker">{l('COMO FUNCIONA','HOW IT WORKS','CÓMO FUNCIONA')}</p>
   <h2 id="process-title" className="cinema-section-title">{l('Da ideia ao projeto','From idea to project','De la idea al proyecto')}<em>{l('digital pronto.','ready to launch.','digital listo.')}</em></h2>
   <div className="cinema-segmented" role="group" aria-label={l('Tipo de solução','Solution type','Tipo de solución')}>{modes.map((m,i)=><button key={m.name[0]} type="button" aria-pressed={mode===i} onClick={()=>{setMode(i);setStep(0);setPaused(false);setRun(r=>r+1);}}><i aria-hidden="true"/>{local(locale,m.name)}</button>)}</div>
   <p className="cinema-process-intro" aria-live="polite">{local(locale,selected.intro)}</p>
   <div className="cinema-steps">{selected.steps.map((s,i)=><button key={mode+'-'+i} type="button" className={'cinema-step '+(step===i?'active':'')} aria-pressed={step===i} onClick={()=>{setStep(i);setPaused(true);}}><span className="cinema-step-no">{String(i+1).padStart(2,'0')}</span><strong>{local(locale,s.title)}</strong><small>{local(locale,s.desc)}</small></button>)}</div>
   <div className="cinema-demo" data-mode={mode} data-step={step} data-running={visible&&!paused&&!reduced}>
    <div className="cinema-demo-toolbar"><div><span className="cinema-status-dot"/><small>{l('DEMONSTRAÇÃO INTERATIVA','INTERACTIVE DEMO','DEMOSTRACIÓN INTERACTIVA')}</small></div><span>{String(step+1).padStart(2,'0')} / 03</span></div>
    <div className="cinema-demo-scene" key={mode+'-'+run}>{mode===0?<WebsiteDemo step={step}/>:mode===1?<SystemsDemo step={step}/>:<AutomationDemo step={step}/>}</div>
    <Flow labels={selected.flow} progress={step/2}/>
    <div className="cinema-demo-footer"><span>{l('Simulação ilustrativa','Illustrative simulation','Simulación ilustrativa')} · {local(locale,selected.steps[step].title)}</span><div><button type="button" disabled={!!reduced} className="cinema-round" aria-label={paused||step===2?l('Reproduzir demonstração','Play demonstration','Reproducir demostración'):l('Pausar demonstração','Pause demonstration','Pausar demostración')} onClick={()=>{if(step===2){setStep(0);setPaused(false);}else setPaused(v=>!v);}}>{paused||step===2?'▶':'Ⅱ'}</button><button type="button" className="cinema-round" aria-label={l('Reiniciar demonstração','Restart demonstration','Reiniciar demostración')} onClick={()=>{setStep(0);setPaused(false);setRun(r=>r+1);}}>↻</button></div></div>
   </div>
  </div>
 </section>;
}
export function TransformationStory(){
 const locale=useLocale(),l=(pt:string,en:string,es:string)=>local(locale,[pt,en,es]);
 const ref=useRef<HTMLElement>(null),visible=useVisible(ref),reduced=useReducedMotion();
 const [stage,setStage]=useState(0);
 useEffect(()=>{if(!visible||reduced)return;let frame=0;function update(){frame=0;const nodes=ref.current?.querySelectorAll<HTMLElement>('.story-step');if(!nodes?.length)return;let active=0;for(let i=0;i<nodes.length;i++)if(nodes[i].getBoundingClientRect().top<innerHeight*.62)active=i;setStage(active);}function schedule(){if(!frame)frame=requestAnimationFrame(update);}update();window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',schedule);return()=>{cancelAnimationFrame(frame);window.removeEventListener('scroll',schedule);window.removeEventListener('resize',schedule);};},[visible,reduced]);
 const displayStage=reduced?4:stage;
 const nodes=[l('Dados','Data','Datos'),l('Tarefas','Tasks','Tareas'),l('Processos','Processes','Procesos'),l('Clientes','Customers','Clientes')];
 return <section ref={ref} className="section cinema-story" aria-labelledby="story-title"><div className="shell">
  <div className="cinema-centered"><p className="cinema-kicker">{l('TRANSFORMAÇÃO DIGITAL','DIGITAL TRANSFORMATION','TRANSFORMACIÓN DIGITAL')}</p><h2 id="story-title" className="cinema-section-title">{l('Menos complexidade.','Less complexity.','Menos complejidad.')}<em>{l('Mais possibilidades.','More possibilities.','Más posibilidades.')}</em></h2></div>
  <div className="cinema-story-grid"><div className="story-visual" data-stage={displayStage} aria-hidden="true"><div className="story-visual-top"><span>AXYRON<span>.IA</span></span><small>{String(displayStage+1).padStart(2,'0')} / 05</small></div><div className="story-assembly">
   <svg className="story-lines" viewBox="0 0 400 260" preserveAspectRatio="none"><g fill="none" stroke="#6a9bff" strokeWidth="1.4"><path d="M65 45 Q130 45 200 130M335 45 Q270 45 200 130M65 215 Q130 215 200 130M335 215 Q270 215 200 130"/></g><circle cx="200" cy="130" r="5" fill="#92beff"/></svg>
   {nodes.map((node,i)=><div className={'story-module module-'+i} key={node}><b>{['▤','✓','⌘','◇'][i]}</b>{node}</div>)}
   <div className="story-core"><span>AX</span><small>{l('Solução integrada','Integrated solution','Solución integrada')}</small></div>
   <div className="story-final"><SystemsDemo step={2}/></div>
  </div><div className="story-visual-caption">{local(locale,story[displayStage].title)}</div></div>
  <div className="story-steps">{story.map((s,i)=><article key={s.title[0]} className={'story-step '+(displayStage===i?'active':'')}><span>{String(i+1).padStart(2,'0')}</span><div><h3>{local(locale,s.title)}</h3><p>{local(locale,s.desc)}</p></div></article>)}</div></div>
 </div></section>;
}

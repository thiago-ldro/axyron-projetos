'use client';

import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {useEffect,useId,useRef,useState,type CSSProperties,type PointerEvent as ReactPointerEvent} from 'react';
import {Inquiry} from './portfolio';

const panels=[
 {label:'FINANÇAS',value:'R$ 48.250',sub:'Fluxo de caixa · DEMO',kind:'chart',points:'0,48 20,44 40,52 65,29 82,34 104,17 125,24 150,4'},
 {label:'CRM',value:'128',sub:'Contatos · DEMO',kind:'bars'},
 {label:'INTELIGÊNCIA ARTIFICIAL',value:'IA',sub:'Fluxo de análise · DEMO',kind:'nodes'},
 {label:'WEB EXPERIENCE',value:'DESIGN / DEV',sub:'Prévia de interface · DEMO',kind:'web'},
 {label:'AUTOMAÇÃO',value:'06 fluxos',sub:'Rotinas · DEMO',kind:'nodes'},
 {label:'OPERAÇÕES',value:'92%',sub:'Indicador simulado · DEMO',kind:'bars'},
 {label:'CRESCIMENTO',value:'+24%',sub:'Cenário ilustrativo · DEMO',kind:'chart',points:'0,56 20,49 40,53 64,37 85,41 105,20 126,24 150,6'},
 {label:'CLIENTES',value:'36',sub:'Registros · DEMO',kind:'people'},
] as const;
type PanelData=typeof panels[number];
function SignalChart({kind,points}:{kind:string;points?:string}){
 if(kind==='chart')return <svg className="signal-chart" viewBox="0 0 150 60" aria-hidden="true"><path d="M0 15H150M0 35H150M0 55H150" stroke="currentColor" opacity=".16" fill="none"/><path d={'M'+(points||'0,52 30,40 60,46 90,23 120,28 150,5').replaceAll(' ',' L')+' L150,60 L0,60 Z'} fill="#496cff" opacity=".17"/><polyline points={points||'0,52 30,40 60,46 90,23 120,28 150,5'} fill="none" stroke="#9abfff" strokeWidth="1.8" strokeLinejoin="round" pathLength="1" className="signal-line"/></svg>;
 if(kind==='nodes')return <div className="signal-nodes" aria-hidden="true"><i/><b/><i/><b/><i/></div>;
 if(kind==='web')return <div className="signal-web" aria-hidden="true"><i/><i/><i/><span/></div>;
 if(kind==='people')return <div className="signal-people" aria-hidden="true">{[0,1,2].map(i=><div key={i}><i/><b/><span/></div>)}</div>;
 return <div className="signal-bars" aria-hidden="true">{[35,58,43,76,65,92,83].map((h,i)=><i key={i} style={{height:h+'%',animationDelay:(i*.09)+'s'}}/>)}</div>;
}
function tilt(e:ReactPointerEvent<HTMLElement>){
 if(e.pointerType!=='mouse'||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const r=e.currentTarget.getBoundingClientRect();
 const x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
 e.currentTarget.style.setProperty('--tilt-x',((.5-y)*8)+'deg');
 e.currentTarget.style.setProperty('--tilt-y',((x-.5)*10)+'deg');
 e.currentTarget.style.setProperty('--shine-x',(x*100)+'%');
 e.currentTarget.style.setProperty('--shine-y',(y*100)+'%');
}
function resetTilt(e:ReactPointerEvent<HTMLElement>){for(const k of ['--tilt-x','--tilt-y','--shine-x','--shine-y'])e.currentTarget.style.removeProperty(k);}
function HoloPanel({data,index}:{data:PanelData;index:number}){
 return <div className={'holo-panel holo-'+index} onPointerMove={tilt} onPointerLeave={resetTilt}>
  <div className="holo-top"><span>{data.label}</span><i/></div><strong>{data.value}</strong><SignalChart kind={data.kind} points={'points' in data?data.points:undefined}/><small>{data.sub}</small>
 </div>;
}
function RobotHand({side}:{side:'left'|'right'}){
 const id=useId().replaceAll(':','');
 const metal=id+'-metal',dark=id+'-dark',joint=id+'-joint',glow=id+'-glow';
 const fingers=[{x:123,y:140,r:-22,n:3},{x:151,y:121,r:-9,n:3},{x:183,y:119,r:7,n:3},{x:214,y:137,r:23,n:3}];
 return <svg className={'robot-hand robot-'+side} viewBox="0 0 330 350" aria-hidden="true">
 <defs>
  <linearGradient id={metal} x1="0" y1="0" x2="1" y2=".7"><stop stopColor="#526179"/><stop offset=".22" stopColor="#c4d3e8"/><stop offset=".47" stopColor="#f9fdff"/><stop offset=".7" stopColor="#a4b7d4"/><stop offset="1" stopColor="#3f4b62"/></linearGradient>
  <linearGradient id={dark} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#334257"/><stop offset=".52" stopColor="#080e19"/><stop offset="1" stopColor="#7185a4"/></linearGradient>
  <radialGradient id={joint}><stop stopColor="#a7cfff"/><stop offset=".25" stopColor="#4a73ad"/><stop offset=".4" stopColor="#18253a"/><stop offset=".75" stopColor="#3f4e65"/><stop offset="1" stopColor="#111a2c"/></radialGradient>
  <radialGradient id={glow}><stop stopColor="#e9f6ff"/><stop offset=".25" stopColor="#719aff" stopOpacity=".95"/><stop offset="1" stopColor="#496cff" stopOpacity="0"/></radialGradient>
 </defs>
 <g transform="translate(6 12) rotate(-18 165 225)">
 <path d="M112 328L128 252 194 244 223 328Z" fill={'url(#'+dark+')'} stroke="#657a99" strokeWidth="2"/>
 <path d="M118 338L134 272 180 272 202 338Z" fill={'url(#'+metal+')'} stroke="#c2d9f0" strokeWidth="1.5"/>
 <path d="M141 275L150 318 184 318 176 274" fill="#142238" stroke="#6687b1" strokeWidth="2"/>
 <path d="M151 283L158 309 178 309 173 283" fill="none" stroke="#78aeff" strokeWidth="2"/>
 <ellipse cx="161" cy="249" rx="48" ry="18" fill={'url(#'+dark+')'} stroke="#7b8caa" strokeWidth="2"/>
 {fingers.map(({x,y,r,n},i)=><g key={x} transform={'translate('+x+' '+y+') rotate('+r+')'}>
   {Array.from({length:n},(_,j)=><g key={j} transform={'translate(0 '+(-j*31)+')'}>
    <rect x="-13" y="-29" width="26" height="32" rx="7" fill={'url(#'+metal+')'} stroke="#5f7899" strokeWidth="1.2"/>
    <path d="M-8 -24H4L9 -18V-5H-8Z" fill="#d5e4f5" opacity=".5"/>
    <path d="M-7 -20V-8M6 -20V-8" stroke="#526d94" strokeWidth="1"/>
    <circle cy="1" r="8" fill={'url(#'+joint+')'} stroke="#7b8da7"/>
    <circle cy="1" r="2" fill="#a6c9ff"/>
   </g>)}
   <path d="M-12 -91Q-11 -107 0 -109Q12 -107 12 -91L8 -84H-8Z" fill={'url(#'+metal+')'} stroke="#7188aa"/>
   <rect x="-7" y="-106" width="14" height="5" rx="2" fill="#cce5ff"/>
   {i===1&&<><circle className="finger-aura" cy="-109" r="28" fill={'url(#'+glow+')'}/><circle className="finger-pulse" cy="-109" r="17" fill="none" stroke="#99bbff" strokeWidth="1.4"/></>}
 </g>)}
 <g transform="translate(108 208) rotate(-54)"><rect x="-15" y="-47" width="30" height="53" rx="10" fill={'url(#'+metal+')'} stroke="#7188aa"/><circle r="12" fill={'url(#'+joint+')'} stroke="#8195b1"/><g transform="translate(0 -48) rotate(-20)"><rect x="-13" y="-35" width="26" height="38" rx="9" fill={'url(#'+metal+')'} stroke="#7188aa"/><circle r="8" fill={'url(#'+joint+')'}/></g></g>
 <path d="M112 148Q117 132 146 134L202 138Q229 142 233 171L220 223 192 249 136 247 106 219 102 178Z" fill={'url(#'+dark+')'} stroke="#7087a5" strokeWidth="2"/>
 <path d="M117 157L147 145 198 148 222 164 210 211 186 235 139 233 118 214 112 182Z" fill={'url(#'+metal+')'} stroke="#adc1dc" strokeWidth="1.5"/>
 <path d="M139 166L183 158 208 177 193 210 164 226 133 205 128 185Z" fill="#18273e" stroke="#778eae" strokeWidth="1.5"/>
 <path d="M144 174L181 168 197 181 184 204 164 216 141 199 136 185Z" fill="#334c70"/>
 <path d="M149 181L175 177 187 185 178 198 163 206 150 195Z" fill="#101c31" stroke="#75afff" strokeWidth="1.5"/>
 <path d="M126 165L118 187 128 208M210 167L219 184 208 208M146 235L182 237" fill="none" stroke="#b6cce4" strokeWidth="2"/>
 {[ [121,173],[210,175],[143,229],[192,225] ].map(([x,y])=><circle key={x} cx={x} cy={y} r="3.4" fill="#0e1728" stroke="#8fa9c7"/>)}
 </g></svg>;
}
function Core({large=false}:{large?:boolean}){
 return <div className={'ax-core'+(large?' ax-core-large':'')} aria-hidden="true"><div className="core-orbit core-orbit-one"/><div className="core-orbit core-orbit-two"/><div className="core-orbit core-orbit-three"/><div className="core-chip"><div className="core-die"><img src="/marca.svg" alt="" width="48" height="48"/></div>{Array.from({length:12},(_,i)=><i key={i} style={{'--pin':i} as CSSProperties}/>)}</div><div className="core-label">AXYRON CORE <span>●</span></div></div>;
}
export function FuturisticHero(){
 return <section id="inicio" className="hero future-hero" data-scene>
   <div className="future-grid" aria-hidden="true"/><div className="future-stars" aria-hidden="true">{Array.from({length:24},(_,i)=><i key={i} style={{left:((i*37+7)%99)+'%',top:((i*23+11)%96)+'%',animationDelay:(i%7*.6)+'s'}}/>)}</div>
   <div className="shell future-intro"><p className="future-tag"><i/> AXYRON · PRESENÇA INTERNACIONAL</p>
    <h1>SITES E SISTEMAS<br/><em>PERSONALIZADOS.</em></h1>
    <p>Transformamos negócios através de tecnologia, automação e experiências digitais extraordinárias.</p>
    <div className="actions"><Inquiry>Transforme seu negócio.</Inquiry><Link data-magnetic className="button secondary" href="#trabalhos">Explore nossos projetos. <span aria-hidden="true">↘</span></Link></div>
   </div>
   <div className="future-stage" aria-label="Interfaces e indicadores demonstrativos">
     <div className="stage-beam" aria-hidden="true"/><svg className="stage-circuits" viewBox="0 0 1200 480" preserveAspectRatio="none" aria-hidden="true"><g fill="none" stroke="#5685ff" strokeWidth="1.4"><path d="M600 250 L490 250 430 166 205 166 155 90"/><path d="M600 250 L710 250 770 166 995 166 1045 90"/><path d="M600 250 L450 330 230 330 120 400"/><path d="M600 250 L750 330 970 330 1080 400"/><path d="M600 250V480"/></g><g fill="none" stroke="#b1cfff" strokeWidth="3" strokeDasharray="12 420" className="circuit-pulse"><path d="M600 250 L490 250 430 166 205 166 155 90"/><path d="M600 250 L710 250 770 166 995 166 1045 90"/><path d="M600 250 L450 330 230 330 120 400"/><path d="M600 250 L750 330 970 330 1080 400"/><path d="M600 250V480"/></g></svg>
     <RobotHand side="left"/><RobotHand side="right"/>
     <div className="holo-grid">{panels.map((data,i)=><HoloPanel key={data.label} data={data} index={i}/>)}</div><Core/>
   </div>
   <div className="shell future-foot"><span>THE FUTURE OF DIGITAL BUSINESS.</span><span>INTERFACES · DADOS DEMONSTRATIVOS</span><Link href="#ecossistema">Descubra o ecossistema ↓</Link></div>
 </section>;
}
const products=[
 ['GOV','Licitações públicas','Organização de oportunidades e processos de licitação.','nodes','M3 8h18M5 8v11M10 8v11M14 8v11M19 8v11M2 20h20M3 6l9-4 9 4'],
 ['DENTAL','Gestão odontológica','Uma visão integrada de pacientes, atendimentos e organização da clínica.','people','M12 21c-3-2-6-5-7-10C3 4 9 2 12 6c3-4 9-2 7 5-1 5-4 8-7 10Z'],
 ['FOOD','Experiências gastronômicas','Cardápios digitais e conceitos de gestão de pedidos.','web','M4 3v8m4-8v8m4-8v8M4 8h8M8 11v10M19 3v18m0-18c-3 2-3 8 0 9'],
 ['CRM','Gestão comercial','Visualização de contatos, oportunidades e etapas do relacionamento.','people','M4 20v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2M10 10a4 4 0 1 0 0-8 4 4 0 0 0 0 8M17 3a4 4 0 0 1 0 7'],
 ['IA','Inteligência artificial','Conceitos de agentes e fluxos inteligentes para empresas.','nodes','M9 3h6l2 4 4 2v6l-4 2-2 4H9l-2-4-4-2V9l4-2 2-4ZM9 9h6v6H9Z'],
 ['OS','Gestão operacional','Painéis e processos para organizar o funcionamento do negócio.','bars','M3 3h18v18H3ZM3 9h18M9 9v12'],
 ['FINANÇAS','Gestão financeira','Visualização de fluxo de caixa e indicadores financeiros.','chart','M3 3v18h18M6 16l5-5 4 3 6-8'],
 ['AUTOMAÇÕES','Automação de processos','Fluxos para reduzir tarefas repetitivas e integrar operações.','nodes','M4 3h6v6H4ZM14 15h6v6h-6ZM10 6h4a3 3 0 0 1 3 3v6M7 9v8h7']
] as const;
export function Ecosystem(){
 const [selected,setSelected]=useState<string|null>(null);
 return <section className="section future-ecosystem" id="ecossistema" data-scene><div className="shell">
   <div className="future-section-head"><p className="eyebrow"><i/> ECOSSISTEMA AXYRON / 01</p><h2>Tecnologia que <em>conecta.</em></h2><p>Conheça a visão do nosso ecossistema. As interfaces abaixo são demonstrações conceituais, não confirmação de disponibilidade comercial.</p></div>
   <div className="ecosystem-hub"><div className="hub-line" aria-hidden="true"/><Core large/><div className="hub-line" aria-hidden="true"/></div>
   <div className="ecosystem-grid">{products.map(([name,title,desc,kind,path])=><article key={name} className={'ecosystem-product'+(selected===name?' expanded':'')} onPointerMove={tilt} onPointerLeave={resetTilt}>
     <button type="button" className="product-trigger" aria-expanded={selected===name} onClick={()=>setSelected(s=>s===name?null:name)}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={path}/></svg><span><small>AXYRON</small><strong>{name}</strong></span><span aria-hidden="true" className="product-arrow">↗</span></button>
     <span className="concept-label">DEMONSTRAÇÃO CONCEITUAL</span><h3>{title}</h3><p>{desc}</p><div className="product-demo" aria-hidden="true"><SignalChart kind={kind}/></div>
     {selected===name&&<div className="product-more"><span>Quer explorar uma solução para sua empresa?</span><Inquiry className="button secondary">Conversar com a AXYRON</Inquiry></div>}
   </article>)}</div>
 </div></section>;
}
export function FutureNav({institutional}:{institutional:string}){
 const pathname=usePathname();const [open,setOpen]=useState(false);const [active,setActive]=useState('inicio');const [sound,setSound]=useState(false);const audio=useRef<AudioContext|null>(null);
 useEffect(()=>{const ids=['inicio','ecossistema','trabalhos','solucoes','contato'];const observer=new IntersectionObserver(entries=>{const visible=entries.filter(e=>e.isIntersecting).sort((a,b)=>b.intersectionRatio-a.intersectionRatio);if(visible[0])setActive(visible[0].target.id);},{rootMargin:'-15% 0px -55% 0px',threshold:[0,.15,.5]});for(const id of ids){const el=document.getElementById(id);if(el)observer.observe(el);}return()=>observer.disconnect();},[pathname]);
 function tone(){try{const ctx=audio.current??new AudioContext();audio.current=ctx;void ctx.resume();const o=ctx.createOscillator(),g=ctx.createGain();o.type='sine';o.frequency.setValueAtTime(720,ctx.currentTime);o.frequency.exponentialRampToValueAtTime(430,ctx.currentTime+.11);g.gain.setValueAtTime(.025,ctx.currentTime);g.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+.16);o.connect(g);g.connect(ctx.destination);o.start();o.stop(ctx.currentTime+.17);}catch{}}
 useEffect(()=>{if(!sound)return;const onClick=(e:MouseEvent)=>{if(e.target instanceof Element&&e.target.closest('.public-site button,.public-site .button,.pill-nav a'))tone();};document.addEventListener('click',onClick);return()=>document.removeEventListener('click',onClick);},[sound]);
 useEffect(()=>()=>{void audio.current?.close().catch(()=>{});},[]);
 const nav=[['Início','/','inicio'],['Ecossistema','/#ecossistema','ecossistema'],['Projetos','/projetos','trabalhos'],['Soluções','/#solucoes','solucoes']] as const;
 return <header className="header future-header"><div className="shell pill-nav"><Link href="/" className="brand" aria-label="AXYRON, início" onClick={()=>setOpen(false)}><img src="/marca.svg" width="30" height="30" alt=""/>AXYRON<span>.</span></Link><button className="nav-toggle" type="button" aria-expanded={open} aria-controls="main-nav" onClick={()=>setOpen(x=>!x)}>{open?'Fechar':'Menu'} <span aria-hidden="true">{open?'×':'☰'}</span></button><nav id="main-nav" className={open?'nav-open':''} aria-label="Principal">{nav.map(([label,url,id])=><Link key={id} href={url} className={(pathname==='/projetos'&&id==='trabalhos'||pathname==='/'&&active===id)?'nav-active':''} onClick={()=>setOpen(false)}>{label}</Link>)}{institutional&&<a href={institutional}>Site institucional</a>}</nav><div className="nav-actions"><button type="button" className="sound-toggle" aria-pressed={sound} aria-label={sound?'Desativar efeitos sonoros':'Ativar efeitos sonoros'} onClick={()=>{if(!sound)tone();setSound(v=>!v)}}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4Z"/>{sound?<path d="M16 8a6 6 0 0 1 0 8m2-10a9 9 0 0 1 0 12"/>:<path d="m16 9 5 6m0-6-5 6"/>}</svg></button><Link className="button primary header-contact" data-magnetic href="/#contato" onClick={()=>setOpen(false)}>Contato ↗</Link></div></div></header>;
}
export function SceneMotion(){
 useEffect(()=>{const scenes=[...document.querySelectorAll<HTMLElement>('[data-scene],.public-site .project-art,.public-site .section')];const io=new IntersectionObserver(entries=>{for(const e of entries){e.target.classList.toggle('scene-visible',e.isIntersecting);if(e.isIntersecting)e.target.classList.add('scene-seen');}},{rootMargin:'120px',threshold:0});scenes.forEach(s=>io.observe(s));return()=>io.disconnect();},[]);
 return null;
}

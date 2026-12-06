'use client';
import {createContext,useContext,useEffect,useRef,type ReactNode} from 'react';
import {type Locale} from '../lib/i18n';
const LocaleContext=createContext<Locale>('pt-BR');
export function LanguageProvider({locale,children}:{locale:Locale;children:ReactNode}){return <LocaleContext.Provider value={locale}>{children}</LocaleContext.Provider>;}
export const useLocale=()=>useContext(LocaleContext);
const choices=[['pt-BR','🇧🇷','Português (Brasil)','PT-BR'],['en-GB','🇬🇧','English','EN'],['es-ES','🇪🇸','Español','ES']] as const;
export function LanguageSelector(){
 const locale=useLocale();
 const menu=useRef<HTMLDetailsElement>(null);
 const trigger=useRef<HTMLElement>(null);
 const active=choices.find(([code])=>code===locale)??choices[0];
 const label=locale==='pt-BR'?'Idioma do site':locale==='en-GB'?'Website language':'Idioma del sitio';
 useEffect(()=>{
  const closeOutside=(event:PointerEvent)=>{if(menu.current?.open&&event.target instanceof Node&&!menu.current.contains(event.target))menu.current.open=false;};
  const closeEscape=(event:KeyboardEvent)=>{if(event.key==='Escape'&&menu.current?.open){menu.current.open=false;trigger.current?.focus();}};
  document.addEventListener('pointerdown',closeOutside);
  document.addEventListener('keydown',closeEscape);
  return()=>{document.removeEventListener('pointerdown',closeOutside);document.removeEventListener('keydown',closeEscape);};
 },[]);
 function select(next:Locale){document.cookie='axyron_locale='+next+'; Path=/; Max-Age=31536000; SameSite=Lax'+(location.protocol==='https:'?'; Secure':'');if(menu.current)menu.current.open=false;if(next!==locale)window.location.reload();else trigger.current?.focus();}
 return <details ref={menu} className="language-dropdown">
  <summary ref={trigger} className="language-trigger" aria-label={label+': '+active[2]} title={label}>
   <span aria-hidden="true" className="language-flag">{active[1]}</span><span aria-hidden="true" className="language-code">{active[3]}</span><svg aria-hidden="true" width="10" height="10" viewBox="0 0 12 12" fill="none"><path d="m3 4.5 3 3 3-3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
  </summary>
  <div className="language-options" role="group" aria-label={label}>{choices.map(([code,flag,name])=><button key={code} type="button" className="language-choice" lang={code} aria-label={name} aria-pressed={locale===code} onClick={()=>select(code)}><span className="language-flag" aria-hidden="true">{flag}</span><span>{name}</span>{locale===code&&<span className="language-check" aria-hidden="true">✓</span>}</button>)}</div>
 </details>;
}

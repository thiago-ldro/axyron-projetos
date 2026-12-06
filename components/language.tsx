'use client';
import {createContext,useContext,type ReactNode} from 'react';
import {type Locale} from '../lib/i18n';
const LocaleContext=createContext<Locale>('pt-BR');
export function LanguageProvider({locale,children}:{locale:Locale;children:ReactNode}){return <LocaleContext.Provider value={locale}>{children}</LocaleContext.Provider>;}
export const useLocale=()=>useContext(LocaleContext);
const choices=[['pt-BR','🇧🇷','Português (Brasil)','PT-BR'],['en-GB','🇬🇧','English','EN'],['es-ES','🇪🇸','Español','ES']] as const;
export function LanguageSelector(){
 const locale=useLocale();
 const label=locale==='pt-BR'?'Idioma do site':locale==='en-GB'?'Website language':'Idioma del sitio';
 function select(next:Locale){if(next===locale)return;document.cookie='axyron_locale='+next+'; Path=/; Max-Age=31536000; SameSite=Lax'+(location.protocol==='https:'?'; Secure':'');window.location.reload();}
 return <div className="language-strip"><div className="shell language-strip-inner"><span className="language-caption" aria-hidden="true">🌐 {label}</span><div className="language-options" role="group" aria-label={label}>{choices.map(([code,flag,name,short])=><button key={code} type="button" className="language-choice" lang={code} aria-label={name} aria-pressed={locale===code} onClick={()=>select(code)}><span aria-hidden="true">{flag}</span><span className="language-long">{name}</span><span aria-hidden="true" className="language-short">{short}</span></button>)}</div></div></div>;
}

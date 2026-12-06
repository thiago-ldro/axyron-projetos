import {t} from '../lib/i18n';
import {getLocale} from '../lib/i18n-server';
import Link from 'next/link';
export default async function NotFound(){const locale=await getLocale();return <div className="shell textual"><p className="eyebrow">AXYRON</p><h1> {t(locale,"Projeto indisponível.")} </h1><Link className="button primary" href="/projetos"> {t(locale,"Explorar portfólio")} </Link></div>;}

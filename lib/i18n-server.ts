import {cache} from 'react';
import {cookies,headers} from 'next/headers';
import {detectLocale} from './i18n';
export const getLocale=cache(async()=>{
 const [cookie,header]=await Promise.all([cookies(),headers()]);
 return detectLocale(cookie.get('axyron_locale')?.value,header.get('x-vercel-ip-country'),header.get('accept-language'));
});

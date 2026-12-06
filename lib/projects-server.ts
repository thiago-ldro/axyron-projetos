import {cache} from 'react';
import {createClient} from '@supabase/supabase-js';
import {initialProjects,type Media,type MediaKey,type Project} from './projects';

const url=process.env.NEXT_PUBLIC_SUPABASE_URL;
const key=process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
const client=url&&key?createClient(url,key,{auth:{autoRefreshToken:false,persistSession:false},global:{fetch:(input,init)=>fetch(input,{...init,cache:'no-store',signal:AbortSignal.timeout(4500)})}}):null;
export const getProjects=cache(async ():Promise<Project[]>=>{
  if(!client)return initialProjects;
  try {
    const {data,error}=await client.from('portfolio_projects').select('*').eq('published',true).eq('archived',false).order('position').order('name');
    if(error) {console.error('Erro ao consultar o portfólio',error.code);return [];}
    const projects=(data||[]) as Project[];
    const paths=[...new Set(projects.flatMap(p=>Object.values(p.media_paths||{})).filter(Boolean))];
    const uploads=paths.length?(await client.storage.from('portfolio-media').createSignedUrls(paths,3600)).data:[];
    const signed=new Map((uploads||[]).flatMap(item=>item.path&&item.signedUrl?[[item.path,item.signedUrl]]:[]));
    return projects.map(p=>{
      const bundled=initialProjects.find(project=>project.slug===p.slug&&project.availability==='captured');
      const media:Media={...(p.slug==='right-builder'?bundled?.media:{}),...p.media};
      for(const [field,value] of Object.entries(p.media_paths||{})){
        const link=signed.get(value);
        if(link)media[field as MediaKey]=link;
      }
      return {...p,media,availability:p.slug==='right-builder'&&bundled&&media.desktop&&media.mobile&&media.full?'captured':p.availability};
    });
  } catch {console.error('O portfólio está indisponível');return [];}
});

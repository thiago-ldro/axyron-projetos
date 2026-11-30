import {createClient} from '@supabase/supabase-js';

const kinds=['visit','preview','inquiry'];
export async function POST(request:Request){
  const origin=request.headers.get('origin');
  if(origin&&new URL(request.url).origin!==origin) return new Response(null,{status:403});
  const length=Number(request.headers.get('content-length')||0);
  if(length>1024)return new Response(null,{status:413});
  try{
    const body=await request.text();
    if(body.length>1024)return new Response(null,{status:413});
    const {project,event}=JSON.parse(body) as {project:unknown;event:unknown};
    if(typeof project!=='string'||!/^[a-z0-9-]{1,100}$/.test(project)||typeof event!=='string'||!kinds.includes(event))return new Response(null,{status:400});
    const url=process.env.NEXT_PUBLIC_SUPABASE_URL, key=process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
    if(!url||!key)return new Response(null,{status:204});
    const db=createClient(url,key,{auth:{autoRefreshToken:false,persistSession:false}});
    const {error}=await db.from('portfolio_clicks').insert({project_slug:project,event});
    return new Response(null,{status:error?422:204});
  }catch{return new Response(null,{status:400});}
}

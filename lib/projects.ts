import report from '../public/capturas/catalogo.json';

export type MediaKey = 'desktop' | 'mobile' | 'full' | 'video';
export type Media = Partial<Record<MediaKey,string>>;
export type Project = {
  slug:string;name:string;url:string;segment:string;categories:string[];description:string;
  concept:string;identity:string;features:string[];kind:'demo'|'client'|'unspecified';
  featured:boolean;published:boolean;archived:boolean;position:number;embeddable:boolean;
  media:Media;media_paths:Media;availability:'captured'|'protected'|'unavailable';
};
export const projectTypes = {demo:'Demonstração',client:'Projeto contratado',unspecified:'Projeto de portfólio'};
const copy = [
  ['right-builder','Right Builder Co.','https://right-builder.vercel.app/','Construção e Reformas · Reino Unido',['Construção e Reformas','Projetos Internacionais','Reino Unido'],'Website em inglês desenvolvido para a Right Builder Co., empresa de construção e reformas de Stockport e Greater Manchester, no Reino Unido. Apresenta serviços, portfólio de obras e solicitação de orçamento via WhatsApp.','right-builder'],
  ['fabio-barber-shop','Fabio Barber Shop','https://fabio-barber-shop.vercel.app/','Barbearia · Londres, Reino Unido',['Barbearias','Projetos Internacionais','Reino Unido'],"Website em inglês para a Fabio Barber Shop, barbearia em Wembley, Londres, com apresentação de serviços, estilos de corte e solicitação de agendamento.",'fabio-barber-shop'],
  ['vivant-odontologia','Vivant Odontologia','https://vivant-odontologia.vercel.app/','Saúde e Odontologia',['Odontologia','Saúde e Clínicas'],'Uma experiência digital voltada à odontologia, combinando identidade visual, apresentação institucional e facilidade de contato.','vivant'],
  ['clinica-prosperity','Clínica Prosperity','https://clinica-prosperity.vercel.app/','Saúde e Clínicas',['Saúde e Clínicas'],'Uma proposta digital para clínicas que desejam fortalecer sua presença online e apresentar seus serviços de maneira moderna e profissional.','prosperity'],
  ['conexa-odontologia','Conexa Odontologia','https://conexa-odontologia.vercel.app/','Saúde e Odontologia',['Odontologia','Saúde e Clínicas'],'Uma experiência digital desenvolvida para aproximar pacientes da clínica, apresentar seus diferenciais e facilitar o contato.','conexa'],
  ['arquitetura-engenharia','Arquitetura & Engenharia','https://arquitetura-engenharia.vercel.app/','Arquitetura e Engenharia',['Arquitetura e Engenharia'],'Uma experiência visual desenvolvida para valorizar projetos, conceitos arquitetônicos, processos criativos e soluções de engenharia.','arquitetura'],
  ['sorrisokids-family','SorrisoKids Family','https://family-kids-2q7ke5vzy-axyron.vercel.app/','Odontopediatria',['Odontologia'],'Uma experiência digital temática de super-heróis, com linguagem lúdica e comunicação acolhedora para toda a família.','sorrisokids'],
  ['energia-solar','Energia Solar','https://energia-solar-gules.vercel.app/','Energia Renovável',['Energia Solar'],'Uma proposta digital interativa voltada à apresentação da energia solar, economia e soluções sustentáveis.','solar'],
] as const;
type Report = Record<string,{availability:Project['availability'];identity?:string;features?:string[];embeddable?:boolean}>;
export const initialProjects:Project[] = copy.map(([slug,name,url,segment,categories,description,asset],index)=>{
  const capture=(report as Report)[asset];
  const availability=capture?.availability||'unavailable';
  return {
    slug,name,url,segment,categories:[...categories],description,
    concept:description,identity:capture?.identity||(asset==='right-builder'?'Identidade original da empresa, com tipografia moderna e fotografias do catálogo de serviços.':''),features:capture?.features||(asset==='right-builder'?['Website responsivo em inglês britânico','Catálogo com oito serviços e filtros','Galeria de fotografias de obras','Formulário de orçamento integrado ao WhatsApp','Imagens otimizadas em WebP']:[]),
    kind:asset==='right-builder'?'client':asset==='sorrisokids'||asset==='conexa'?'demo':'unspecified',featured:asset==='right-builder'||asset==='fabio-barber-shop'||asset==='vivant'||asset==='arquitetura',published:true,archived:false,
    position:index+1,embeddable:capture?.embeddable||false,availability,media_paths:{},
    media:availability==='captured'?Object.fromEntries(['desktop','mobile','full'].map(key=>[key,'/capturas/'+asset+'/'+key+'.webp'])):{},
  };
});
export function secureUrl(raw:string){
  try {const url=new URL(raw);return url.protocol==='https:'&&!url.username&&!url.password?url.href:'';}
  catch {return '';}
}
export const categoriesFrom = (projects:Project[]) => [...new Set(projects.flatMap(project=>project.categories))];
export const commercialNumber=(process.env.NEXT_PUBLIC_AXYRON_WHATSAPP||'').replace(/\D/g,'');
const message='Olá! Conheci o portfólio da AXYRON e gostaria de solicitar uma demonstração de site personalizada para minha empresa.';
export const commercialMessage=(name?:string)=>message+(name?' O projeto '+name+' chamou minha atenção.':'');
export function whatsappLink(name?:string){
  return /^\d{10,15}$/.test(commercialNumber)?'https://wa.me/'+commercialNumber+'?text='+encodeURIComponent(commercialMessage(name)):'';
}

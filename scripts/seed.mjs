import {readFile,writeFile,mkdir} from 'node:fs/promises';
import ts from 'typescript';

const source=await readFile('lib/projects.ts','utf8');
const report=await readFile('public/capturas/catalogo.json','utf8');
const safeSource=source.replace("import report from '../public/capturas/catalogo.json';",'const report = '+report+';');
const generated=ts.transpileModule(safeSource,{compilerOptions:{module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2022}}).outputText;
const {initialProjects}=await import('data:text/javascript;base64,'+Buffer.from(generated).toString('base64'));
const values=JSON.stringify(initialProjects).replace(/'/g,"''");
const columns='slug, name, url, segment, categories, description, concept, identity, features, kind, featured, published, archived, position, embeddable, media, media_paths, availability';
await mkdir('supabase',{recursive:true});
await writeFile('supabase/seed.sql',
  'insert into public.portfolio_projects ('+columns+')\nselect '+columns+'\nfrom jsonb_populate_recordset(null::public.portfolio_projects, \''+values+'\'::jsonb)\non conflict (slug) do nothing;\n');

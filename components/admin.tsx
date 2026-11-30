'use client';

import {useEffect, useState, type FormEvent} from 'react';
import {db} from '../lib/db-client';
import {categoriesFrom, projectTypes, secureUrl, type MediaKey, type Project} from '../lib/projects';

const mediaSlots = {desktop: 'Captura desktop', mobile: 'Captura mobile', full: 'Página completa', video: 'Vídeo demonstrativo'};
const extensions: Record<string, string> = {
  'image/webp': 'webp', 'image/avif': 'avif', 'image/jpeg': 'jpg',
  'image/png': 'png', 'video/mp4': 'mp4', 'video/webm': 'webm',
};
const imageTypes = Object.keys(extensions).filter(type => type.startsWith('image/')).join(',');
const videoTypes = Object.keys(extensions).filter(type => type.startsWith('video/')).join(',');
const status = (project: Project) => project.archived ? 'Arquivado' : project.published ? 'Publicado' : 'Rascunho';
const lines = (text: string) => [...new Set(text.split('\n').map(line => line.trim()).filter(Boolean))];

type Total = {project_slug: string; event: string; total: number};
type LoginState = 'loading' | 'guest' | 'allowed' | 'denied' | 'offline';

function emptyProject(position: number): Project {
  return {
    slug: '', name: '', url: '', segment: '', categories: [], description: '', concept: '',
    identity: '', features: [], kind: 'unspecified', featured: false, published: false,
    archived: false, position, embeddable: false, media: {}, media_paths: {}, availability: 'unavailable',
  };
}

export function Admin() {
  const [access, setAccess] = useState<LoginState>(db ? 'loading' : 'offline');
  const [projects, setProjects] = useState<Project[]>([]);
  const [totals, setTotals] = useState<Total[]>([]);
  const [selection, setSelection] = useState<Project>();
  const [pending, setPending] = useState(false);
  const [notice, setNotice] = useState('');

  useEffect(() => {
    const client = db;
    if (!client) return;
    let currentUser: string | undefined | null = null;
    let version = 0;
    const {data: {subscription}} = client.auth.onAuthStateChange((_, session) => {
      const userId = session?.user.id;
      if (userId === currentUser) return;
      currentUser = userId;
      const check = ++version;
      if (!userId) {
        setAccess('guest');
        setProjects([]);
        setTotals([]);
        setSelection(undefined);
        return;
      }
      setAccess('loading');
      void (async () => {
        const {data, error} = await client.from('portfolio_admins').select('user_id').eq('user_id', userId).maybeSingle();
        if (check !== version) return;
        if (error) {
          setAccess('denied');
          setNotice('Não foi possível verificar a permissão. Entre novamente.');
          return;
        }
        if (!data) {
          setAccess('denied');
          return;
        }
        const [catalog, counts] = await Promise.all([
          client.from('portfolio_projects').select('*').order('position').order('name'),
          client.rpc('portfolio_click_totals'),
        ]);
        if (check !== version) return;
        setProjects((catalog.data || []) as Project[]);
        setTotals((counts.data || []) as Total[]);
        setNotice(catalog.error || counts.error ? 'Alguns dados do painel não puderam ser carregados. Atualize a página para tentar novamente.' : '');
        setAccess('allowed');
      })();
    });
    return () => {
      version++;
      subscription.unsubscribe();
    };
  }, []);

  async function login(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!db || pending) return;
    setPending(true);
    setNotice('');
    const fields = new FormData(event.currentTarget);
    try {
      const {error} = await db.auth.signInWithPassword({email: String(fields.get('email')).trim(), password: String(fields.get('password'))});
      if (error) setNotice('Não foi possível entrar. Verifique suas credenciais e tente novamente.');
    } catch {
      setNotice('O serviço de autenticação está indisponível. Tente novamente em instantes.');
    } finally {
      setPending(false);
    }
  }

  function saved(project: Project, previousSlug: string) {
    setProjects(list => [...list.filter(item => item.slug !== previousSlug), project].sort((a, b) => a.position - b.position || a.name.localeCompare(b.name, 'pt-BR')));
    setSelection(project);
    setNotice('Projeto salvo.');
  }

  const [editorVersion, setEditorVersion] = useState(0);
  function open(project: Project) {
    setNotice('');
    setSelection(project);
    setEditorVersion(version => version + 1);
  }
  return <section className="shell admin">
    <div className="section-heading">
      <div><p className="eyebrow">AXYRON</p><h1>Painel de projetos.</h1></div>
      {(access === 'allowed' || access === 'denied') && <button className="button secondary" type="button" onClick={async () => {setNotice(''); const result = await db?.auth.signOut(); if (result?.error) setNotice('Não foi possível encerrar a sessão.');}}>Sair</button>}
    </div>
    {notice && <p className="admin-notice" role="status">{notice}</p>}
    {access === 'loading' && <p role="status">Verificando acesso…</p>}
    {access === 'offline' && <p>O serviço de administração aguarda configuração.</p>}
    {access === 'denied' && <p>Esta conta não tem acesso ao painel de projetos.</p>}
    {access === 'guest' && <form className="admin-login" onSubmit={login}>
      <p className="muted">Entre com uma conta autorizada.</p>
      <label>E-mail <input name="email" type="email" autoComplete="username" required/></label>
      <label>Senha <input name="password" type="password" autoComplete="current-password" required/></label>
      <button className="button primary" disabled={pending}>{pending ? 'Entrando…' : 'Entrar'}</button>
    </form>}
    {access === 'allowed' && <div className="admin-workspace">
      <div>
        <button className="button primary" type="button" onClick={() => open(emptyProject(Math.max(0, ...projects.map(item => item.position)) + 1))}>Novo projeto</button>
        <p className="muted admin-explainer">Cliques dos últimos 30 dias. Cada ação é contabilizada como um evento.</p>
        <ul className="admin-list">{projects.map(project => {
          const counts = new Map(totals.filter(total => total.project_slug === project.slug).map(total => [total.event, total.total]));
          return <li key={project.slug}><button type="button" aria-pressed={selection?.slug === project.slug} onClick={() => open(project)}>
            <strong>{project.name}</strong><span>{status(project)} · Ordem {project.position}</span>
            <small>Site {counts.get('visit') || 0} · Prévia {counts.get('preview') || 0} · Solicitação {counts.get('inquiry') || 0}</small>
          </button></li>;
        })}</ul>
      </div>
      {selection ? <Editor key={editorVersion} project={selection} categories={categoriesFrom(projects)} onSave={saved}/> : <p className="muted">Selecione um projeto para editar ou adicione um novo.</p>}
    </div>}
  </section>;
}

function Editor({project, categories, onSave}: {project: Project; categories: string[]; onSave: (project: Project, previousSlug: string) => void}) {
  const [editing, setEditing] = useState(project);
  const [files, setFiles] = useState<Partial<Record<MediaKey, File>>>({});
  const [categoryText, setCategoryText] = useState(project.categories.join('\n'));
  const [featureText, setFeatureText] = useState(project.features.join('\n'));
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState('');
  const set = <K extends keyof Project>(key: K, value: Project[K]) => setEditing(previous => ({...previous, [key]: value}));

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const client = db;
    if (!client || busy) return;
    const url = secureUrl(editing.url.trim());
    if (!url) return setNotice('Informe uma URL HTTPS válida, sem credenciais.');
    if (!editing.name.trim()) return setNotice('Informe o nome do projeto.');
    const categoryList = lines(categoryText);
    const features = lines(featureText);
    if (categoryList.length > 12 || features.length > 25) return setNotice('Use até 12 categorias e 25 funcionalidades.');
    setBusy(true);
    setNotice('');
    const form = event.currentTarget;
    const mediaPaths = {...editing.media_paths};
    const uploaded: string[] = [];
    try {
      for (const [field, file] of Object.entries(files) as [MediaKey, File | undefined][]) {
        if (!file) continue;
        const video = field === 'video';
        const extension = extensions[file.type];
        if (!extension || !file.type.startsWith(video ? 'video/' : 'image/') || file.size > (video ? 25 : 5) * 1024 ** 2) {
          throw new Error('Verifique o formato e o tamanho dos arquivos selecionados.');
        }
        const path = editing.slug + '/' + field + '-' + crypto.randomUUID() + '.' + extension;
        const {error} = await client.storage.from('portfolio-media').upload(path, file, {contentType: file.type, upsert: false});
        if (error) throw new Error('Falha ao carregar ' + mediaSlots[field].toLowerCase() + '.');
        uploaded.push(path);
        mediaPaths[field] = path;
      }
      const record: Project = {
        ...editing, media_paths: mediaPaths, name: editing.name.trim(), url, categories: categoryList,
        features, published: editing.published && !editing.archived,
        availability: mediaPaths.desktop || editing.media.desktop ? 'captured' : editing.availability === 'captured' ? 'unavailable' : editing.availability,
      };
      const operation = project.slug
        ? client.from('portfolio_projects').update(record).eq('slug', project.slug)
        : client.from('portfolio_projects').insert(record);
      const {data, error} = await operation.select().single();
      if (error || !data) throw new Error(error?.code === '23505' ? 'Já existe um projeto com este endereço.' : 'O projeto não pôde ser salvo. Verifique os dados e sua conexão.');
      const saved = data as Project;
      form.querySelectorAll<HTMLInputElement>('input[type="file"]').forEach(input => {input.value = '';});
      setEditing(saved);
      setFiles({});
      onSave(saved, project.slug);
    } catch (error) {
      if (uploaded.length) await client.storage.from('portfolio-media').remove(uploaded);
      setNotice(error instanceof Error ? error.message : 'O projeto não pôde ser salvo.');
    } finally {
      setBusy(false);
    }
  }

  return <form className="admin-editor" onSubmit={save}>
    <h2>{project.slug ? project.name : 'Novo projeto'}</h2>
    <fieldset disabled={busy}><legend>Identificação</legend>
      <div className="admin-fields">
        <label>Nome <input required maxLength={160} value={editing.name} onChange={e => set('name', e.target.value)}/></label>
        <label>Endereço na galeria <input required maxLength={100} pattern={"[a-z0-9]+(\\x2d[a-z0-9]+)*"} value={editing.slug} onChange={e => set('slug', e.target.value)} placeholder="nome-do-projeto"/></label>
        <label>Site original <input type="url" required maxLength={500} value={editing.url} onChange={e => set('url', e.target.value)} placeholder="https://"/></label>
        <label>Segmento <input required maxLength={100} value={editing.segment} onChange={e => set('segment', e.target.value)}/></label>
        <label>Tipo de projeto <select value={editing.kind} onChange={e => set('kind', e.target.value as Project['kind'])}>
          {Object.entries(projectTypes).map(([value, title]) => <option key={value} value={value}>{title}</option>)}
        </select></label>
        <label>Ordem de apresentação <input type="number" required min={0} max={1000000} value={editing.position} onChange={e => set('position', Number(e.target.value))}/></label>
      </div>
    </fieldset>
    <fieldset disabled={busy}><legend>Conteúdo</legend>
      <label>Categorias, uma por linha <textarea value={categoryText} onChange={e => setCategoryText(e.target.value)}/></label>
      <div className="filters">{categories.map(category => <button type="button" key={category} aria-pressed={lines(categoryText).includes(category)} onClick={() => setCategoryText(previous => {
        const list = lines(previous);
        return (list.includes(category) ? list.filter(value => value !== category) : [...list, category]).join('\n');
      })}>{category}</button>)}</div>
      <label>Descrição curta <textarea required maxLength={600} value={editing.description} onChange={e => set('description', e.target.value)}/></label>
      <label>Conceito <textarea maxLength={10000} value={editing.concept} onChange={e => set('concept', e.target.value)}/></label>
      <label>Identidade visual <textarea maxLength={5000} value={editing.identity} onChange={e => set('identity', e.target.value)}/></label>
      <label>Funcionalidades, uma por linha <textarea value={featureText} onChange={e => setFeatureText(e.target.value)}/></label>
    </fieldset>
    <fieldset disabled={busy}><legend>Mídia</legend>
      <p className="muted">Imagens WebP, AVIF, JPEG ou PNG até 5 MB. Vídeos MP4 ou WebM até 25 MB.</p>
      <div className="admin-fields">{(Object.keys(mediaSlots) as MediaKey[]).map(key => <div className="admin-media" key={key}>
        <label>{mediaSlots[key]} <input type="file" accept={key === 'video' ? videoTypes : imageTypes} onChange={e => setFiles(previous => ({...previous, [key]: e.target.files?.[0]}))}/></label>
        {(editing.media_paths[key] || editing.media[key]) && <button className="text-link" type="button" onClick={() => setEditing(previous => {
          const media = {...previous.media};
          const media_paths = {...previous.media_paths};
          delete media[key];
          delete media_paths[key];
          return {...previous, media, media_paths};
        })}>Remover mídia atual</button>}
      </div>)}</div>
    </fieldset>
    <fieldset disabled={busy}><legend>Publicação</legend>
      <div className="admin-fields">
        <label>Status <select value={status(editing)} onChange={e => setEditing(previous => ({...previous, published: e.target.value === 'Publicado', archived: e.target.value === 'Arquivado'}))}>
          <option>Rascunho</option><option>Publicado</option><option>Arquivado</option>
        </select></label>
        <label>Acesso à captura <select value={editing.availability} onChange={e => set('availability', e.target.value as Project['availability'])}>
          <option value="unavailable">Aguardando captura</option><option value="captured">Captura disponível</option><option value="protected">Site original protegido</option>
        </select></label>
      </div>
      <label className="admin-check"><input type="checkbox" checked={editing.featured} onChange={e => set('featured', e.target.checked)}/> Em destaque na página inicial</label>
      <label className="admin-check"><input type="checkbox" checked={editing.embeddable} onChange={e => set('embeddable', e.target.checked)}/> Permitir visualização ao vivo se o site aceitar iframe</label>
    </fieldset>
    <button className="button primary" disabled={busy}>{busy ? 'Salvando…' : 'Salvar projeto'}</button>
    {notice && <p className="admin-notice" role="alert">{notice}</p>}
  </form>;
}

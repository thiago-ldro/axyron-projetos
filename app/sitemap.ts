import type {MetadataRoute} from 'next';
import {getProjects} from '../lib/projects-server';
import {siteUrl} from '../lib/site-url';

export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const projects = await getProjects();
  const urls = ['/', '/projetos', '/privacidade', ...projects.map(project => '/projetos/' + project.slug)];
  return urls.map(path => ({url: new URL(path, siteUrl).href}));
}

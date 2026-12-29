import { getCollection } from 'astro:content';
export const siteName = 'Bruno Romeiro';
export const siteDescription = 'Reflexões e experiências sobre frontend, arquitetura de software e tecnologia.';
export const href = (path = '') => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path.replace(/^\//, '')}`;
export const formatDate = (date: Date) =>
  new Intl.DateTimeFormat('pt-BR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(date);
export const getPosts = async () => (await getCollection('posts')).sort((a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime());
export const readTime = (body?: string) => Math.max(1, Math.ceil((body ?? '').trim().split(/\s+/).length / 220));

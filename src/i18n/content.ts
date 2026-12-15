import { getCollection, type CollectionEntry } from 'astro:content';
import type { Locale } from './routing';

export function contentSlug(entry: { id: string }) {
  return entry.id.replace(/^es\//, '');
}

function localize<T extends { id: string }>(entries: T[], locale: Locale): T[] {
  const originals = entries.filter((entry) => !entry.id.startsWith('es/'));
  return originals.map((entry) => locale === 'es' ? entries.find((candidate) => candidate.id === `es/${entry.id}`) ?? entry : entry);
}

export async function getProjects(locale: Locale): Promise<CollectionEntry<'projects'>[]> {
  const entries = await getCollection('projects');
  return localize(entries, locale).map((entry) => {
    const original = entries.find((candidate) => candidate.id === contentSlug(entry));
    if (!original || original.id === entry.id) return entry;
    return {
      ...entry,
      data: {
        ...entry.data,
        image: original.data.image,
        store: original.data.store,
        storeUrl: original.data.storeUrl,
        itchUrl: original.data.itchUrl,
        widgetUrl: original.data.widgetUrl,
        widgetWidth: original.data.widgetWidth,
        widgetHeight: original.data.widgetHeight,
        playableUrl: original.data.playableUrl,
        featured: original.data.featured,
        order: original.data.order,
      },
    };
  }).sort((first, second) => first.data.order - second.data.order);
}

export async function getPosts(locale: Locale): Promise<CollectionEntry<'blog'>[]> {
  const posts = await getCollection('blog', ({ data }) => !data.draft);
  return localize(posts, locale).map((post) => {
    const original = posts.find((candidate) => candidate.id === contentSlug(post));
    return original && original.id !== post.id ? { ...post, data: { ...post.data, date: original.data.date } } : post;
  }).sort((first, second) => second.data.date.valueOf() - first.data.date.valueOf());
}

export function contentLanguage(entry: { id: string }): Locale {
  return entry.id.startsWith('es/') ? 'es' : 'en';
}
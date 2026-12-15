import { localPath } from '../data/site';

export type Locale = 'en' | 'es';

function withoutBase(pathname: string) {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  if (base && (pathname === base || pathname.startsWith(`${base}/`))) {
    return pathname.slice(base.length) || '/';
  }
  return pathname;
}

export function localeFromPath(pathname: string): Locale {
  return /^\/es(?:\/|$)/.test(withoutBase(pathname)) ? 'es' : 'en';
}

export function localizedPath(locale: Locale, path = '') {
  return localPath(`${locale === 'es' ? 'es/' : ''}${path.replace(/^\/+/, '')}`);
}

export function switchLocalePath(pathname: string, locale: Locale) {
  const path = withoutBase(pathname).replace(/^\/es(?=\/|$)/, '');
  return localizedPath(locale, path);
}
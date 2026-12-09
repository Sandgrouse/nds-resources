/**
 * Prepends Vite's `BASE_URL` to root-relative paths (`/foo`) so static assets
 * and `<a href>` / `<Button href>` links work identically at `/` and under
 * project subpaths such as GitHub Pages (`/nds-resources/`).
 */
export function withBase(url: string): string {
  if (!url || !url.startsWith('/') || url.startsWith('//')) {
    return url;
  }
  const base = import.meta.env.BASE_URL ?? '/';
  if (base === '/') {
    return url;
  }
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  if (url === '/' || url === normalizedBase.slice(0, -1)) {
    return normalizedBase;
  }
  if (url.startsWith(normalizedBase)) {
    return url;
  }
  return `${normalizedBase}${url.replace(/^\/+/, '')}`;
}

export function withBaseSrcSet(srcSet?: string): string | undefined {
  if (!srcSet) return undefined;
  return srcSet
    .split(',')
    .map((entry) => {
      const trimmed = entry.trim();
      if (!trimmed) return trimmed;
      const parts = trimmed.split(/\s+/);
      const [candidate, ...rest] = parts;
      return [withBase(candidate), ...rest].join(' ');
    })
    .join(', ');
}

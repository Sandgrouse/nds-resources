import { Suspense, lazy, useEffect, type ComponentType, type LazyExoticComponent } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getTemplate, templates } from '../templates/registry';
import { REPO_URL } from './config';
import { NotFound } from './NotFound';

const TEMPLATE_PAGES: Record<string, LazyExoticComponent<ComponentType>> = Object.fromEntries(
  templates.map((tpl) => [tpl.slug, lazy(tpl.load)]),
);

export function TemplateFrame() {
  const { slug } = useParams<{ slug: string }>();
  const meta = slug ? getTemplate(slug) : undefined;
  const LazyPage = meta ? TEMPLATE_PAGES[meta.slug] : undefined;

  useEffect(() => {
    if (meta) {
      document.title = `${meta.name} — NDS Resources`;
    }
  }, [meta]);

  if (!meta || !LazyPage) {
    return <NotFound />;
  }

  return (
    <>
      <Suspense
        fallback={
          <main id="main-content" className="nds-container site-section">
            <p>Loading {meta.name} template…</p>
          </main>
        }
      >
        <LazyPage />
      </Suspense>

      <aside className="site-preview-bar" aria-label="Template preview controls">
        <Link to="/">← All templates</Link>
        <span aria-hidden="true">·</span>
        <a
          href={`${REPO_URL}/tree/main/${meta.sourcePath}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          View source on GitHub
        </a>
      </aside>
    </>
  );
}

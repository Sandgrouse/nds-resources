import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Alert, Breadcrumb, Button } from '@nigerian-design-system/react';
import { PageShell } from '../patterns';
import { getTemplate } from '../templates/registry';
import { withBase } from './basePath';
import { NotFound } from './NotFound';

export function ServiceStubPage() {
  const { slug, task } = useParams<{ slug: string; task: string }>();
  const meta = slug ? getTemplate(slug) : undefined;
  const service = meta?.services.find((s) => s.slug === task);

  useEffect(() => {
    if (meta && service) {
      document.title = `${service.title} — ${meta.organisation}`;
    }
  }, [meta, service]);

  if (!meta || !service) {
    return <NotFound />;
  }

  return (
    <PageShell {...meta.shell}>
      <section className="site-section" aria-labelledby="service-stub-heading">
        <div className="nds-container site-stub-box">
          <Breadcrumb
            items={[{ label: meta.organisation, href: withBase(`/templates/${meta.slug}`) }]}
            current={service.title}
          />

          <h1 id="service-stub-heading">{service.title}</h1>

          <Alert
            status="info"
            title="Demo template"
            message="Demo template — this service is not connected to a live government backend."
          />

          <p className="site-section__intro">{service.summary}</p>

          {service.department ? (
            <p>
              <strong>Responsible unit:</strong> {service.department}
            </p>
          ) : null}

          {service.requirements && service.requirements.length > 0 ? (
            <div>
              <h2>What you would normally need</h2>
              <ul>
                {service.requirements.map((req) => (
                  <li key={req}>{req}</li>
                ))}
              </ul>
            </div>
          ) : null}

          <div className="site-hero__actions">
            <Link to={`/templates/${meta.slug}`} className="nds-button nds-button--primary nds-button--md">
              Back to {meta.organisation}
            </Link>
            <Button href={withBase('/')} variant="outline">
              Browse all templates
            </Button>
          </div>
        </div>
      </section>
    </PageShell>
  );
}

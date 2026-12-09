import { ContactBlock, ExternalLink, MapPin, type ContactBlockContent } from '@nigerian-design-system/react';
import { withBase } from '../site/basePath';

export type OfficeLocationProps = {
  id?: string;
  heading: string;
  contact: ContactBlockContent;
  directionsHref: string;
  mapImage?: {
    src: string;
    alt: string;
  };
};

export function OfficeLocation({
  id = 'office-location',
  heading,
  contact,
  directionsHref,
  mapImage,
}: OfficeLocationProps) {
  return (
    <section id={id} aria-label={heading} className="nds-patterns-section nds-patterns-office">
      <div className="nds-container">
        <div className="nds-patterns-office__grid">
          <div className="nds-patterns-office__contact">
            <ContactBlock heading={heading} type="full" contact={contact} />
          </div>

          <div className="nds-map-embed">
            {mapImage ? (
              <a
                className="nds-map-embed__frame nds-map-embed__frame--link"
                href={directionsHref}
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  className="nds-map-embed__image"
                  src={withBase(mapImage.src)}
                  alt={mapImage.alt}
                  width={640}
                  height={400}
                  loading="lazy"
                  decoding="async"
                />
                <span className="nds-sr-only"> (opens in new tab)</span>
              </a>
            ) : (
              <div className="nds-map-embed__frame nds-map-embed__frame--status">
                <div className="nds-map-embed__status">
                  <MapPin className="nds-map-embed__pin" width={24} height={24} aria-hidden="true" />
                  <p className="nds-map-embed__status-title">{heading}</p>
                  <p className="nds-map-embed__status-hint">
                    Use the address details or open directions in a map app.
                  </p>
                </div>
              </div>
            )}
            <p className="nds-map-embed__directions">
              <a
                className="nds-link nds-link--md nds-map-embed__directions-link"
                href={directionsHref}
                target="_blank"
                rel="noopener noreferrer"
              >
                Get directions
                <span className="nds-sr-only"> (opens in new tab)</span>
                <ExternalLink className="nds-map-embed__external" width={16} height={16} aria-hidden="true" />
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

'use client';

import { useState } from 'react';

interface GalleryItem {
  src: string;
  alt: string;
  caption: string;
}

const photos: GalleryItem[] = [
  {
    src: '/images/cybersabha-2/lectern.webp',
    alt: 'A delegate speaks into a microphone at the lectern.',
    caption: 'At the lectern',
  },
  {
    src: '/images/cybersabha-2/placards.webp',
    alt: 'Seated delegates hold up their organisation placards.',
    caption: 'Placards raised',
  },
  {
    src: '/images/cybersabha-2/prizes.webp',
    alt: 'Award recipients display their certificates on stage.',
    caption: 'Award recipients',
  },
  {
    src: '/images/cybersabha-2/team.webp',
    alt: 'The organising team gathered outdoors in club shirts.',
    caption: 'Organising team',
  },
  {
    src: '/images/cybersabha-2/group.webp',
    alt: 'The CyberSabha group poses together at the front of JVN Hall.',
    caption: 'CyberSabha 2.0 group photograph',
  },
];

export default function CyberSabha2Gallery() {
  const [current, setCurrent] = useState(0);
  const [colour, setColour] = useState(false);

  const select = (step: number) => {
    setCurrent((prev) => (prev + step + photos.length) % photos.length);
  };

  const countLabel = `${String(current + 1).padStart(2, '0')} / ${String(photos.length).padStart(2, '0')}`;

  return (
    <section className="cs-section" id="cs-gallery" aria-labelledby="cs-gallery-heading">
      <div className="cs-heading">
        <span className="cs-meta cs-index">[ 03 ]</span>
        <h2 id="cs-gallery-heading">Photographs</h2>
      </div>

      <div className="cs-toolbar cs-meta">
        <button
          type="button"
          onClick={() => setColour((prev) => !prev)}
          aria-pressed={colour}
        >
          {colour ? 'Show B&W' : 'Show colour'}
        </button>
        <button
          type="button"
          onClick={() => select(-1)}
          aria-label="Previous photograph"
        >
          ←
        </button>
        <button
          type="button"
          onClick={() => select(1)}
          aria-label="Next photograph"
        >
          →
        </button>
      </div>

      <figure>
        {photos.map((photo, index) => (
          <div key={photo.src} className="cs-frame" hidden={index !== current}>
            <img
              loading="lazy"
              decoding="async"
              className={colour ? undefined : 'cs-print'}
              src={photo.src}
              alt={photo.alt}
            />
          </div>
        ))}
        <figcaption className="cs-meta cs-caption" aria-live="polite" aria-atomic="true">
          <span>{countLabel}</span>
          <span>{photos[current].caption}</span>
        </figcaption>
      </figure>
    </section>
  );
}

'use client';

import { useState } from 'react';

interface AwardRow {
  award: string;
  delegation: string;
  members: string;
  photo: string;
  photoAlt: string;
  fig: string;
}

const awards: AwardRow[] = [
  {
    award: 'Best Delegate',
    delegation: 'MEITY',
    members: 'Vedant Suryawanshi, Pari Kherde and Parthiv Patankar',
    photo: '/images/cybersabha-2/winner-best-delegate.webp',
    photoAlt:
      'Best Delegate recipients Vedant Suryawanshi, Pari Kherde and Parthiv Patankar receiving their certificate and trophy on stage.',
    fig: 'Pl. 01',
  },
  {
    award: 'High Commendation',
    delegation: 'Apple',
    members: 'Sarthak Sarode, Tanisha Kratate and Gitesh Tade',
    photo: '/images/cybersabha-2/winner-high-commendation.webp',
    photoAlt:
      'High Commendation recipients Sarthak Sarode, Tanisha Kratate and Gitesh Tade holding the Apple placard and receiving their award on stage.',
    fig: 'Pl. 02',
  },
  {
    award: 'Special Mention',
    delegation: 'SPACEX',
    members: 'Yash Kedari, Shravani Bhagwat, Zaweriya Khan and Rajan Udapure',
    photo: '/images/cybersabha-2/winner-special-mention.webp',
    photoAlt:
      'Special Mention recipients Yash Kedari, Shravani Bhagwat, Zaweriya Khan and Rajan Udapure holding the SpaceX placard and receiving their award on stage.',
    fig: 'Pl. 03',
  },
];

export default function CyberSabha2Awards() {
  const [colour, setColour] = useState(false);

  return (
    <section className="cs-section" id="cs-awards" aria-labelledby="cs-awards-heading">
      <div className="cs-heading cs-heading-row">
        <div className="cs-heading-main">
          <span className="cs-meta cs-index">[ 02 ]</span>
          <h2 id="cs-awards-heading">Awards</h2>
        </div>
        <button
          type="button"
          className="cs-toggle-btn"
          onClick={() => setColour((prev) => !prev)}
          aria-pressed={colour}
        >
          {colour ? 'Show B&W' : 'Show colour'}
        </button>
      </div>

      <dl className="cs-roll">
        {awards.map((row) => (
          <div key={row.award} className="cs-roll-item">
            <dt className="cs-meta cs-index">{row.award}</dt>
            <dd className="cs-org">{row.delegation}</dd>
            <dd className="cs-roll-names">{row.members}</dd>
            <dd className="cs-winner-photo">
              <figure>
                <div className="cs-winner-frame">
                  <img
                    src={row.photo}
                    alt={row.photoAlt}
                    width={960}
                    height={720}
                    loading="lazy"
                    decoding="async"
                    className={colour ? undefined : 'cs-print'}
                  />
                </div>
                <figcaption className="cs-meta cs-winner-caption">
                  <span>{row.fig}</span>
                  <span>{row.delegation}</span>
                </figcaption>
              </figure>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

'use client';

import { useState } from 'react';
import Navbar from '@/components/navigation/Navbar';
import Footer from '@/components/navigation/Footer';
import YearSelector from './YearSelector';
import Committee2026View from './Committee2026View';
import { ALL_COMMITTEE_YEARS } from '@/lib/data/committee';
import styles from './committee.module.css';

export default function CommitteePageContent() {
  const [selectedYear, setSelectedYear] = useState(ALL_COMMITTEE_YEARS[0].year);
  const activeYear = ALL_COMMITTEE_YEARS.find((year) => year.year === selectedYear) ?? ALL_COMMITTEE_YEARS[0];
  return (
    <div className={styles.page}>
      <Navbar />
      <main id="committee-top" className={styles.main}>
        <header className={styles.intro}>
          <p className={styles.eyebrow}><span />DESOC / THE COMMITTEE</p>
          <div className={styles.introLayout}>
            <h1>The people<br />behind DESOC.</h1>
            <div className={styles.introAside}>
              <p>A shared curiosity for design and technology.<br className={styles.desktopBreak} /> A team that brings it to life.</p>
              <YearSelector years={ALL_COMMITTEE_YEARS} selectedYear={selectedYear} onSelectYear={setSelectedYear} />
            </div>
          </div>
        </header>
        <p className={styles.srOnly} role="status">Showing the {activeYear.label} committee.</p>
        {activeYear.status === 'revealed' ? (
          <Committee2026View yearData={activeYear} />
        ) : (
          <section id="committee-roster" className={styles.teaser}>
            <p className={styles.eyebrow}>{activeYear.label}</p>
            <h2>The next chapter, coming soon.</h2>
            <p>{activeYear.teaserDetails?.description ?? 'Our next committee will be announced here. Until then, meet the people from previous years.'}</p>
            <a href="https://www.instagram.com/desoc.kkwieer/" target="_blank" rel="noopener noreferrer">Follow DESOC <span aria-hidden="true">↗</span></a>
          </section>
        )}
      </main>
      <Footer showAsciiWave={false} />
    </div>
  );
}

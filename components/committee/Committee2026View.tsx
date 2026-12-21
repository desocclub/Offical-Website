import { useEffect, useRef } from 'react';
import Image from 'next/image';
import type { CommitteeMember, YearCommittee } from '@/types/committee';
import styles from './committee.module.css';

const teamLabels: Record<string, string> = {
  faculty: 'Faculty', core: 'Core', events: 'Events', 'event-management': 'Events', technical: 'Technical',
  design: 'Design', editorial: 'Editorial', creative: 'Creative', tp: 'T&P', gda: 'GDA',
};

function MemberPortrait({ member, priority }: { member: CommitteeMember; priority: boolean }) {
  const profileHref = member.linkedin ?? `https://www.linkedin.com/search/results/people/?keywords=${encodeURIComponent(`${member.name} DESOC KKWIEER`)}`;
  return (
    <article className={styles.member}>
      <div className={styles.portrait}>
        {member.image ? (
          <Image
            src={member.image}
            alt={member.name}
            fill
            sizes="(max-width: 540px) calc((100vw - 52px) / 2), (max-width: 760px) calc((100vw - 72px) / 2), (max-width: 1000px) calc((100vw - 96px) / 3), 320px"
            priority={priority}
            className={styles.photo}
          />
        ) : (
          <span className={styles.initials} aria-label={`Portrait unavailable for ${member.name}`}>
            {member.name.split(' ').map((part) => part[0]).slice(0, 2).join('')}
          </span>
        )}
      </div>
      <div className={styles.memberDetails}>
        <div>
          <h3>{member.name}</h3>
          <p>{member.role}</p>
        </div>
        <a className={styles.profileLink} href={profileHref} target="_blank" rel="noopener noreferrer"
          aria-label={`${member.linkedin ? member.name : `Search for ${member.name}`} on LinkedIn (opens in a new tab)`}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M6 18 18 6M6 6h12v12" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </a>
      </div>
    </article>
  );
}

export default function Committee2026View({ yearData }: { yearData: YearCommittee }) {
  const teams = yearData.teams ?? [];
  const rosterRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reducedMotion.matches || !('IntersectionObserver' in window)) return;

    const elements = Array.from(rosterRef.current?.querySelectorAll<HTMLElement>(
      `.${styles.member}, .${styles.sectionHeading}`,
    ) ?? []);
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add(styles.entrance);
        observer.unobserve(entry.target);
      }
    }, { threshold: 0, rootMargin: '0px 0px -24px 0px' });

    // Keep the initial viewport immediately visible; animate only later content.
    // Content also remains readable without JavaScript or observer support.
    for (const element of elements) {
      if (element.getBoundingClientRect().top >= window.innerHeight) observer.observe(element);
    }

    const stopAnimations = () => {
      if (!reducedMotion.matches) return;
      observer.disconnect();
      elements.forEach((element) => element.classList.remove(styles.entrance));
    };
    reducedMotion.addEventListener('change', stopAnimations);
    return () => {
      observer.disconnect();
      reducedMotion.removeEventListener('change', stopAnimations);
      elements.forEach((element) => element.classList.remove(styles.entrance));
    };
  }, [yearData.year]);

  return (
    <>
      <nav className={styles.teamNav} aria-label="Committee sections">
        <span className={styles.navLabel}>Explore the team</span>
        <div className={styles.teamLinks}>
          {teams.map((team) => (
            <a key={team.id} href={`#${team.id}`}>{teamLabels[team.id] ?? team.title.replace(/ Team$/, '')}</a>
          ))}
        </div>
      </nav>
      <div id="committee-roster" key={yearData.year} ref={rosterRef}>
        {teams.map((team, index) => (
          <section key={team.id} id={team.id} className={styles.teamSection} aria-labelledby={`${team.id}-title`}>
            <header className={styles.sectionHeading}>
              <span className={styles.sectionNumber}>{String(index + 1).padStart(2, '0')}</span>
              <h2 id={`${team.id}-title`}>{team.title.replace(' & Leadership', '').replace(/ Team$/, '')}</h2>
            </header>
            <div className={`${styles.memberGrid} ${team.id === 'faculty' ? styles.facultyGrid : ''}`}>
              {team.members.map((member, memberIndex) => (
                <MemberPortrait key={member.id} member={member} priority={index === 0 && memberIndex < 2} />
              ))}
            </div>
          </section>
        ))}
      </div>
      <div className={styles.endnote}>
        <span>Many perspectives. One DESOC.</span>
        <a href="#committee-top">Back to top <span aria-hidden="true">↑</span></a>
      </div>
    </>
  );
}

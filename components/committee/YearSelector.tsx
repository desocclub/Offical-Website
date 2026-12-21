import type { YearCommittee } from '@/types/committee';
import styles from './committee.module.css';

interface YearSelectorProps {
  years: YearCommittee[];
  selectedYear: string;
  onSelectYear: (year: string) => void;
}

export default function YearSelector({ years, selectedYear, onSelectYear }: YearSelectorProps) {
  return (
    <div className={styles.yearSelector}>
      <span id="committee-year-label" className={styles.yearLabel}>Academic year</span>
      <div className={styles.yearOptions} role="group" aria-labelledby="committee-year-label">
        {years.map((year) => (
          <button key={year.year} type="button" aria-pressed={year.year === selectedYear}
            aria-controls="committee-roster" onClick={() => onSelectYear(year.year)}>
            {year.label}
            {year.status === 'teaser' && <span className={styles.soon}>Soon</span>}
          </button>
        ))}
      </div>
    </div>
  );
}

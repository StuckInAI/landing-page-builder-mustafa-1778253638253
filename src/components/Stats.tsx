import styles from './Stats.module.css';
import type { Stat } from '@/types';

const STATS: Stat[] = [
  { value: '50k+', label: 'Active Users' },
  { value: '$2.4M', label: 'Revenue Generated' },
  { value: '99.9%', label: 'Uptime Guaranteed' },
  { value: '4.9★', label: 'Average Rating' },
];

export default function Stats() {
  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        {STATS.map((s) => (
          <div key={s.label} className={styles.item}>
            <span className={styles.value}>{s.value}</span>
            <span className={styles.label}>{s.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

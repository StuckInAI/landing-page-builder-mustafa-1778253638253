import { Quote } from 'lucide-react';
import styles from './Testimonials.module.css';
import type { Testimonial } from '@/types';

const TESTIMONIALS: Testimonial[] = [
  {
    name: 'Sarah Mitchell',
    role: 'CMO at BrandForge',
    quote: 'RedWave completely transformed how we approach campaigns. Our engagement tripled in just 3 months. Absolutely game-changing.',
    avatar: 'SM',
  },
  {
    name: 'James Carter',
    role: 'Founder, Velocity Labs',
    quote: 'I was skeptical at first, but the results speak for themselves. RedWave is the most powerful marketing platform I have ever used.',
    avatar: 'JC',
  },
  {
    name: 'Priya Nair',
    role: 'Growth Lead at ScaleUp',
    quote: 'The AI copy tool alone is worth it. We cut content creation time by 70% and our click-through rates have never been higher.',
    avatar: 'PN',
  },
];

export default function Testimonials() {
  return (
    <section className={styles.section} id="testimonials">
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.eyebrow}>Testimonials</span>
          <h2 className={styles.title}>Loved by <span className={styles.accent}>bold brands</span></h2>
          <p className={styles.sub}>Don&apos;t take our word for it — hear from the businesses on fire.</p>
        </div>

        <div className={styles.grid}>
          {TESTIMONIALS.map((t) => (
            <div key={t.name} className={styles.card}>
              <Quote size={28} className={styles.quoteIcon} />
              <p className={styles.quote}>{t.quote}</p>
              <div className={styles.author}>
                <div className={styles.avatar}>{t.avatar}</div>
                <div>
                  <div className={styles.name}>{t.name}</div>
                  <div className={styles.role}>{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { ArrowRight } from 'lucide-react';
import styles from './CTA.module.css';

export default function CTA() {
  return (
    <section className={styles.section} id="contact">
      <div className={styles.inner}>
        <div className={styles.blob} />
        <span className={styles.eyebrow}>Ready to ignite?</span>
        <h2 className={styles.title}>Start your red-hot journey today</h2>
        <p className={styles.sub}>
          Join 50,000+ brands already crushing their goals with RedWave.
          No credit card. No commitment. Just results.
        </p>
        <div className={styles.form}>
          <input
            type="email"
            placeholder="Enter your email address"
            className={styles.input}
          />
          <button type="button" className={styles.btn}>
            Get Started Free
            <ArrowRight size={16} />
          </button>
        </div>
        <p className={styles.fine}>By signing up you agree to our Terms of Service and Privacy Policy.</p>
      </div>
    </section>
  );
}

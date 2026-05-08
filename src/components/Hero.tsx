import { ArrowRight, Play } from 'lucide-react';
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.section}>
      <div className={styles.bg}>
        <div className={styles.blob1} />
        <div className={styles.blob2} />
        <div className={styles.grid} />
      </div>

      <div className={styles.container}>
        <div className={styles.badge}>
          <span className={styles.badgeDot} />
          Introducing RedWave 2.0
        </div>

        <h1 className={styles.headline}>
          Ignite Your Brand with
          <span className={styles.accent}> Fiery Passion</span>
        </h1>

        <p className={styles.sub}>
          RedWave empowers bold businesses to stand out, captivate audiences,
          and drive results — with red-hot marketing tools built for impact.
        </p>

        <div className={styles.actions}>
          <a href="#pricing" className={styles.primaryBtn}>
            Start for Free
            <ArrowRight size={18} />
          </a>
          <a href="#features" className={styles.secondaryBtn}>
            <span className={styles.playIcon}>
              <Play size={14} fill="currentColor" />
            </span>
            Watch Demo
          </a>
        </div>

        <p className={styles.trust}>
          No credit card required &nbsp;·&nbsp; 14-day free trial &nbsp;·&nbsp; Cancel anytime
        </p>
      </div>

      <div className={styles.heroVisual}>
        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <div className={styles.dots}>
              <span /><span /><span />
            </div>
            <span className={styles.cardTitle}>Campaign Dashboard</span>
          </div>
          <div className={styles.bars}>
            {[65, 80, 55, 90, 70, 95, 75].map((h, i) => (
              <div key={i} className={styles.barWrap}>
                <div className={styles.bar} style={{ height: `${h}%` }} />
              </div>
            ))}
          </div>
          <div className={styles.cardStats}>
            <div className={styles.statItem}>
              <span className={styles.statVal}>+124%</span>
              <span className={styles.statLbl}>Engagement</span>
            </div>
            <div className={styles.statItem}>
              <span className={styles.statVal}>98k</span>
              <span className={styles.statLbl}>Reach</span>
            </div>
            <div className={styles.statItem}>
              <span className={styles.statVal}>4.9★</span>
              <span className={styles.statLbl}>Rating</span>
            </div>
          </div>
        </div>

        <div className={styles.floatBadge1}>🔥 Trending Now</div>
        <div className={styles.floatBadge2}>↑ 42% growth</div>
      </div>
    </section>
  );
}

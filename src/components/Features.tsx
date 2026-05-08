import { Zap, Target, BarChart3, Shield, Globe, Sparkles } from 'lucide-react';
import styles from './Features.module.css';

type FeatureItem = {
  icon: React.ReactNode;
  title: string;
  description: string;
};

const FEATURES: FeatureItem[] = [
  {
    icon: <Zap size={24} />,
    title: 'Lightning Fast',
    description: 'Deploy campaigns in seconds with our blazing-fast infrastructure. No delays, no excuses.',
  },
  {
    icon: <Target size={24} />,
    title: 'Precision Targeting',
    description: 'Reach the exact right audience with AI-driven segmentation and behavioral analytics.',
  },
  {
    icon: <BarChart3 size={24} />,
    title: 'Real-time Analytics',
    description: 'Watch your metrics climb in real time. Every click, conversion, and dollar tracked.',
  },
  {
    icon: <Shield size={24} />,
    title: 'Enterprise Security',
    description: 'Bank-grade encryption and compliance built in. Your data stays safe, always.',
  },
  {
    icon: <Globe size={24} />,
    title: 'Global Reach',
    description: 'Publish across 180+ countries with localized content and multi-language support.',
  },
  {
    icon: <Sparkles size={24} />,
    title: 'AI-Powered Copy',
    description: 'Generate red-hot copy that converts with our built-in AI writing assistant.',
  },
];

export default function Features() {
  return (
    <section className={styles.section} id="features">
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.eyebrow}>Why RedWave?</span>
          <h2 className={styles.title}>Everything you need to
            <span className={styles.accent}> dominate</span>
          </h2>
          <p className={styles.sub}>
            A complete suite of tools engineered for brands that refuse to blend in.
          </p>
        </div>

        <div className={styles.grid}>
          {FEATURES.map((f) => (
            <div key={f.title} className={styles.card}>
              <div className={styles.iconWrap}>{f.icon}</div>
              <h3 className={styles.cardTitle}>{f.title}</h3>
              <p className={styles.cardDesc}>{f.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

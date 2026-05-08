import { Check } from 'lucide-react';
import styles from './Pricing.module.css';
import type { PricingPlan } from '@/types';

const PLANS: PricingPlan[] = [
  {
    name: 'Starter',
    price: '$0',
    period: '/month',
    description: 'Perfect for solo marketers getting started.',
    features: ['5 active campaigns', '10k impressions/mo', 'Basic analytics', 'Email support'],
    highlighted: false,
    cta: 'Get Started Free',
  },
  {
    name: 'Growth',
    price: '$49',
    period: '/month',
    description: 'For growing teams ready to scale their impact.',
    features: ['50 active campaigns', '500k impressions/mo', 'Advanced analytics', 'AI copy assistant', 'Priority support'],
    highlighted: true,
    cta: 'Start Free Trial',
  },
  {
    name: 'Enterprise',
    price: '$199',
    period: '/month',
    description: 'For large organizations that demand the best.',
    features: ['Unlimited campaigns', 'Unlimited impressions', 'Custom analytics', 'Dedicated manager', 'SLA guarantee', 'Custom integrations'],
    highlighted: false,
    cta: 'Contact Sales',
  },
];

export default function Pricing() {
  return (
    <section className={styles.section} id="pricing">
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.eyebrow}>Pricing</span>
          <h2 className={styles.title}>Simple, <span className={styles.accent}>transparent</span> pricing</h2>
          <p className={styles.sub}>No hidden fees. No surprises. Just results.</p>
        </div>

        <div className={styles.grid}>
          {PLANS.map((plan) => (
            <div
              key={plan.name}
              className={`${styles.card} ${plan.highlighted ? styles.highlighted : ''}`}
            >
              {plan.highlighted && (
                <div className={styles.popularBadge}>Most Popular 🔥</div>
              )}
              <div className={styles.planName}>{plan.name}</div>
              <div className={styles.priceRow}>
                <span className={styles.price}>{plan.price}</span>
                <span className={styles.period}>{plan.period}</span>
              </div>
              <p className={styles.desc}>{plan.description}</p>
              <ul className={styles.featureList}>
                {plan.features.map((f) => (
                  <li key={f} className={styles.featureItem}>
                    <Check size={16} className={styles.checkIcon} />
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href="#"
                className={`${styles.btn} ${plan.highlighted ? styles.btnPrimary : styles.btnOutline}`}
              >
                {plan.cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

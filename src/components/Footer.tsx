import { Flame } from 'lucide-react';
import styles from './Footer.module.css';

const LINKS = [
  { heading: 'Product', items: ['Features', 'Pricing', 'Changelog', 'Roadmap'] },
  { heading: 'Company', items: ['About', 'Blog', 'Careers', 'Press'] },
  { heading: 'Legal', items: ['Privacy', 'Terms', 'Cookies', 'Licenses'] },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <div className={styles.logo}>
              <Flame size={24} />
              <span>RedWave</span>
            </div>
            <p className={styles.tagline}>
              The bold marketing platform for brands that refuse to be ordinary.
            </p>
          </div>

          <div className={styles.linksGrid}>
            {LINKS.map((col) => (
              <div key={col.heading}>
                <div className={styles.colHeading}>{col.heading}</div>
                <ul className={styles.colList}>
                  {col.items.map((item) => (
                    <li key={item}>
                      <a href="#" className={styles.footerLink}>{item}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.bottom}>
          <p className={styles.copy}>&copy; {new Date().getFullYear()} RedWave, Inc. All rights reserved.</p>
          <p className={styles.made}>Made with ❤️ and a lot of 🔥</p>
        </div>
      </div>
    </footer>
  );
}

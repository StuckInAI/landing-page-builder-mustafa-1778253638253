import { useState } from 'react';
import { Menu, X, Flame } from 'lucide-react';
import styles from './Navbar.module.css';

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const links = ['Features', 'Testimonials', 'Pricing', 'Contact'];

  return (
    <header className={styles.header}>
      <nav className={styles.nav}>
        <a href="#" className={styles.logo}>
          <Flame size={28} />
          <span>RedWave</span>
        </a>

        <ul className={styles.links}>
          {links.map((link) => (
            <li key={link}>
              <a href={`#${link.toLowerCase()}`} className={styles.link}>
                {link}
              </a>
            </li>
          ))}
        </ul>

        <a href="#pricing" className={styles.cta}>Get Started</a>

        <button
          className={styles.burger}
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {open && (
        <div className={styles.mobile}>
          {links.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className={styles.mobileLink}
              onClick={() => setOpen(false)}
            >
              {link}
            </a>
          ))}
          <a href="#pricing" className={styles.mobileCta} onClick={() => setOpen(false)}>
            Get Started
          </a>
        </div>
      )}
    </header>
  );
}

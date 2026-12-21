'use client';

import { useEffect, useState } from 'react';
import { navLinks, profile } from '@/lib/content';

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const toggleTheme = () => {
    const root = document.documentElement;
    const next = root.dataset.theme === 'light' ? 'dark' : 'light';
    root.dataset.theme = next;
    try {
      localStorage.setItem('theme', next);
    } catch {}
  };

  return (
    <nav className={scrolled ? 'nav scrolled' : 'nav'}>
      <div className="wrap">
        <a href="#top" className="logo">
          {profile.short}
          <span>.</span>
        </a>
        <div className="nav-links">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
          <a href="#contact" className="keep">
            Contact
          </a>
          <a href={profile.cvUrl} className="keep nav-cv" target="_blank" rel="noopener">
            CV ↓
          </a>
          <button className="theme-btn" onClick={toggleTheme} aria-label="Toggle color theme">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
            </svg>
          </button>
        </div>
      </div>
    </nav>
  );
}

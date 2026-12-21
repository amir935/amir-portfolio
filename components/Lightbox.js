'use client';

import { createContext, useContext, useEffect, useState } from 'react';

const LightboxContext = createContext(() => {});

export const useLightbox = () => useContext(LightboxContext);

export default function LightboxProvider({ children }) {
  const [item, setItem] = useState(null);

  useEffect(() => {
    if (!item) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => e.key === 'Escape' && setItem(null);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [item]);

  return (
    <LightboxContext.Provider value={setItem}>
      {children}
      {item && (
        <div className="lb open" role="dialog" aria-modal="true" aria-label="Screenshot viewer" onClick={() => setItem(null)}>
          <button aria-label="Close" autoFocus>
            ×
          </button>
          {/* Full-resolution original, so text in screenshots stays readable */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={item.src} alt={item.caption || ''} />
          {item.caption && <p>{item.caption}</p>}
        </div>
      )}
    </LightboxContext.Provider>
  );
}

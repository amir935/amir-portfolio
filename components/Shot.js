'use client';

import Image from 'next/image';
import { useLightbox } from './Lightbox';

/** A clickable screenshot. `scroll` makes a tall image pan down on hover. */
export default function Shot({ img, alt = '', caption, scroll = false, sizes = '(max-width: 960px) 100vw, 50vw', priority = false }) {
  const open = useLightbox();
  const show = () => open({ src: img.src, caption });

  return (
    <div
      className={scroll ? 'shot scroll' : 'shot'}
      role="button"
      tabIndex={0}
      aria-label={caption ? `Enlarge: ${caption}` : 'Enlarge screenshot'}
      onClick={show}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          show();
        }
      }}
    >
      <Image src={img} alt={alt} sizes={sizes} priority={priority} quality={85} />
    </div>
  );
}

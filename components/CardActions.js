'use client';

import { useLightbox } from './Lightbox';

const Eye = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

const GitHub = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5z" />
  </svg>
);

/** Eye + GitHub buttons that fade in on the top-right of a project cover. */
export default function CardActions({ title, demo, github, coverSrc }) {
  const open = useLightbox();
  const canPreview = demo || coverSrc;
  if (!canPreview && !github) return null;

  return (
    <div className="pcard-actions">
      {demo ? (
        <a href={demo} target="_blank" rel="noopener noreferrer" aria-label={`View ${title} live`} title="View live">
          <Eye />
        </a>
      ) : coverSrc ? (
        <button type="button" onClick={() => open({ src: coverSrc, caption: title })} aria-label={`Preview ${title}`} title="Preview">
          <Eye />
        </button>
      ) : null}
      {github && (
        <a href={github} target="_blank" rel="noopener noreferrer" aria-label={`${title} source on GitHub`} title="View code on GitHub">
          <GitHub />
        </a>
      )}
    </div>
  );
}

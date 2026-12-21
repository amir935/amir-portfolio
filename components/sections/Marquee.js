import { marquee } from '@/lib/content';

export default function Marquee() {
  // The list is rendered twice so the loop scrolls seamlessly.
  const items = [...marquee, ...marquee];
  return (
    <div className="strip" aria-hidden="true">
      <div className="strip-track">
        {items.map((t, i) => (
          <span key={i}>{t}</span>
        ))}
      </div>
    </div>
  );
}

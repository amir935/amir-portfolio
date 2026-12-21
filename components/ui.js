// Small shared building blocks (server components).

export function Arrow() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function Frame({ label, className = '', children }) {
  return (
    <div className={`frame ${className}`.trim()}>
      <div className="frame-bar">
        <i />
        <i />
        <i />
        <span>{label}</span>
      </div>
      {children}
    </div>
  );
}

export function SecHead({ eyebrow, title, lead }) {
  return (
    <div className="sec-head reveal">
      <div>
        <span className="eyebrow">{eyebrow}</span>
        <h2>{title}</h2>
      </div>
      <p className="lead">{lead}</p>
    </div>
  );
}

export function Tags({ items }) {
  return (
    <div className="tags">
      {items.map((t) => (
        <span key={t} className="tag">
          {t}
        </span>
      ))}
    </div>
  );
}

export function Ticks({ items }) {
  return (
    <ul className="ticks">
      {items.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  );
}

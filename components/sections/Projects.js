import Image from 'next/image';
import { SecHead } from '@/components/ui';
import CardActions from '@/components/CardActions';
import { projects } from '@/lib/content';

// Line icons drawn on covers that have no screenshot, one per badge.
const icons = {
  ai: (
    <>
      <path d="M12 3l1.8 4.6L18.5 9l-4.7 1.4L12 15l-1.8-4.6L5.5 9l4.7-1.4z" />
      <path d="M18 15l.9 2.1 2.1.9-2.1.9L18 21l-.9-2.1L15 18l2.1-.9z" />
    </>
  ),
  'full-stack': (
    <>
      <path d="M12 3l9 5-9 5-9-5z" />
      <path d="M3 13l9 5 9-5" />
      <path d="M3 17.5l9 5 9-5" opacity=".5" />
    </>
  ),
  integration: (
    <>
      <circle cx="5" cy="12" r="2.5" />
      <circle cx="19" cy="5" r="2.5" />
      <circle cx="19" cy="19" r="2.5" />
      <path d="M7.3 11l9.4-5M7.3 13l9.4 5" />
    </>
  ),
  web: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2.5" />
      <path d="M3 9h18M7 6.5h.01M10 6.5h.01" />
    </>
  ),
};

const slug = (tag) => tag.toLowerCase();

function Cover({ p }) {
  if (p.cover) {
    return (
      <div className="pcard-cover">
        <Image src={p.cover} alt={`${p.title} screenshot`} sizes="(max-width: 640px) 100vw, (max-width: 960px) 50vw, 380px" quality={80} />
      </div>
    );
  }
  return (
    <div className="pcard-cover drawn" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
        {icons[slug(p.tag)] ?? icons.web}
      </svg>
    </div>
  );
}

function Card({ p }) {
  const link = p.demo || p.github;
  return (
    <article className={`pcard reveal tone-${slug(p.tag)}`}>
      <div className="pcard-media">
        <Cover p={p} />
        <span className="pcard-badge">{p.tag}</span>
        <CardActions title={p.title} demo={p.demo} github={p.github} coverSrc={p.cover?.src} />
      </div>
      <div className="pcard-body">
        <h4>
          {link ? (
            <a href={link} target="_blank" rel="noopener noreferrer">
              {p.title}
            </a>
          ) : (
            p.title
          )}
          {link && (
            <svg className="pcard-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M7 17L17 7M8 7h9v9" />
            </svg>
          )}
        </h4>
        <p>{p.text}</p>
        {p.tech?.length > 0 && (
          <ul className="pcard-tech">
            {p.tech.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="states">
      <div className="wrap">
        <SecHead
          eyebrow="Selected projects"
          title={
            <>
              More things I&apos;ve <em>built</em>
            </>
          }
          lead="AI applications, enterprise integrations and full-stack products, from Telegram bots to CloudHub APIs."
        />
        <div className="proj-grid">
          {projects.map((p) => (
            <Card key={p.title} p={p} />
          ))}
        </div>
      </div>
    </section>
  );
}

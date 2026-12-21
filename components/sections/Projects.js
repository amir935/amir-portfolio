import { SecHead } from '@/components/ui';
import { projects } from '@/lib/content';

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
            <div key={p.title} className="proj reveal">
              <small>{p.tag}</small>
              <h4>{p.title}</h4>
              <p>{p.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

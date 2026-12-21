import { SecHead } from '@/components/ui';
import { ProjectCard } from '@/components/sections/PowerPlatform';
import { muleProjects } from '@/lib/content';

export default function MuleSoft() {
  return (
    <section id="mulesoft" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <SecHead
          eyebrow="MuleSoft · Integration · 2021 – present"
          title={
            <>
              Integrations that <em>keep running</em>
            </>
          }
          lead={
            <>
              Anypoint Studio flows and DataWeave transforms built for real data: batch processing, external API calls,
              careful error handling and data privacy.{' '}
              <span className="note">Click a screenshot to see the full flow.</span>
            </>
          }
        />
        <div className="pp-grid">
          {muleProjects.map((p) => (
            <ProjectCard key={p.title} p={p} />
          ))}
        </div>
      </div>
    </section>
  );
}

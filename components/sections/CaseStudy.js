import Shot from '@/components/Shot';
import { Frame, SecHead } from '@/components/ui';
import { caseMeta, caseStats } from '@/lib/content';
import { img } from '@/lib/images';

export default function CaseStudy() {
  return (
    <section id="work">
      <div className="wrap">
        <SecHead
          eyebrow="Featured project"
          title={
            <>
              Evangadi Forum — a <em>calm</em> place for technical Q&amp;A
            </>
          }
          lead={
            <>
              An AI-powered community forum for bootcamp cohorts. Learners ask with context, search the archive by keyword{' '}
              <em>or</em> meaning, and ground answers in their own course PDFs through a retrieval-augmented pipeline that cites
              its sources.
            </>
          }
        />

        <div className="case-meta reveal">
          {caseMeta.map((m) => (
            <div key={m.label}>
              <small>{m.label}</small>
              <b>{m.value}</b>
            </div>
          ))}
        </div>

        <Frame label="evangadi-forum.app — hover to scroll the full page" className="reveal">
          <Shot img={img.landing} alt="Evangadi Forum landing page: 'A calm place for technical Q&A'" caption="Public landing page" scroll sizes="(max-width: 1200px) 100vw, 1180px" />
        </Frame>

        <div className="stats">
          {caseStats.map((s) => (
            <div key={s.label} className="stat reveal">
              <b data-count={s.value}>{s.value}</b>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

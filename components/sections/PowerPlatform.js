import fs from 'node:fs';
import path from 'node:path';
import Shot from '@/components/Shot';
import BusMockup from '@/components/BusMockup';
import { SecHead, Tags } from '@/components/ui';
import { powerProjects } from '@/lib/content';

// Optional screenshots dropped into /public/assets replace a card's illustration
// automatically (checked at build time), e.g. public/assets/pp-audit-app.png.
const optionalShots = {
  'Audit Application': {
    file: 'assets/pp-audit-app.png',
    width: 1485,
    height: 835,
    caption: 'Audit Application — Power Apps canvas app',
    alt: 'Audit app showing a question, scoring criteria, result buttons, deviation count, auditor notes and evidence tips',
  },
};

function resolveShot(project) {
  const extra = optionalShots[project.title];
  if (!extra || !fs.existsSync(path.join(process.cwd(), 'public', extra.file))) return project;
  return {
    ...project,
    visual: 'shot',
    img: { src: `/${extra.file}`, width: extra.width, height: extra.height },
    caption: extra.caption,
    alt: extra.alt,
  };
}

function ReconIllustration() {
  const rows = [
    ['80%', null, null, 'ok'],
    ['65%', null, null, 'ok'],
    ['90%', null, '55%', 'ex'],
    ['70%', null, null, 'ok'],
  ];
  return (
    <div className="pp-visual" aria-hidden="true">
      <div className="flow">
        <span>Excel</span>
        <i />
        <span>Script</span>
        <i />
        <span>Flow</span>
        <i />
        <span>SharePoint</span>
      </div>
      <div className="mini-table">
        <div className="r head">
          <span>Account</span>
          <span>DM</span>
          <span>GL</span>
          <span>Check</span>
        </div>
        {rows.map(([a, b, c, status], i) => (
          <div key={i} className={status === 'ex' ? 'r flag' : 'r'}>
            <b className="sk" style={{ width: a }} />
            <b className="sk" style={b ? { width: b } : undefined} />
            <b className="sk" style={c ? { width: c } : undefined} />
            <em className={status}>{status === 'ex' ? 'Exception' : 'Match'}</em>
          </div>
        ))}
      </div>
    </div>
  );
}

function AuditIllustration() {
  const crit = [
    ['70%', 4],
    ['55%', 5],
    ['62%', 'dev'],
    ['48%', 3],
  ];
  return (
    <div className="pp-visual" aria-hidden="true">
      <div className="app">
        <div className="app-top">
          <b>Audit · Criteria</b>
          <span className="pill">In progress</span>
        </div>
        {crit.map(([w, score], i) => (
          <div key={i} className="crit">
            <b className="sk" style={{ width: w }} />
            {score === 'dev' ? (
              <span className="chip">Deviation</span>
            ) : (
              <span className="dots">
                {[0, 1, 2, 3, 4].map((d) => (
                  <i key={d} className={d < score ? 'on' : undefined} />
                ))}
              </span>
            )}
          </div>
        ))}
        <div className="score">
          <span>Score</span>
          <div className="bar">
            <span style={{ width: '78%' }} />
          </div>
        </div>
      </div>
    </div>
  );
}

function Visual({ p }) {
  if (p.visual === 'shot' || p.visual === 'flow') {
    return (
      <div className={p.visual === 'flow' ? 'pp-visual has-shot flowshot' : 'pp-visual has-shot'}>
        <Shot img={p.img} alt={p.alt} caption={p.caption} scroll={p.visual === 'flow'} sizes="(max-width: 960px) 100vw, 400px" />
        {p.visual === 'flow' && <span className="hover-hint">Hover to scroll</span>}
      </div>
    );
  }
  if (p.visual === 'bus') {
    return (
      <div className="pp-visual">
        <BusMockup />
      </div>
    );
  }
  if (p.visual === 'audit') return <AuditIllustration />;
  return <ReconIllustration />;
}

/** One project card: a visual on top (screenshot, flow or illustration) and the write-up below. */
export function ProjectCard({ p }) {
  return (
    <article className={`pp-card${p.wide ? ' wide' : ''}${p.featured ? ' featured' : ''} reveal`} style={{ '--hue': p.hue }}>
      <Visual p={p} />
      <div className="pp-body">
        <div className="pp-kicker">
          <i />
          {p.kicker}
        </div>
        <h3>{p.title}</h3>
        <p>{p.text}</p>
        <Tags items={p.tags} />
      </div>
    </article>
  );
}

export default function PowerPlatform() {
  const items = powerProjects.map(resolveShot);
  return (
    <section id="power" className="pp">
      <div className="wrap">
        <SecHead
          eyebrow="Power Platform · Freelance · 2025 – present"
          title={
            <>
              Low-code that <em>replaces</em> the spreadsheet
            </>
          }
          lead={
            <>
              For a US-based client I build Power Apps, Power Automate and Power BI solutions that turn manual Excel work into
              automated, auditable processes on SharePoint.{' '}
              <span className="note">
                Click a screenshot to enlarge it. Where client data is confidential, I&apos;ve used an illustration instead.
              </span>
            </>
          }
        />
        <div className="pp-grid">
          {items.map((p) => (
            <ProjectCard key={p.title} p={p} />
          ))}
        </div>
      </div>
    </section>
  );
}

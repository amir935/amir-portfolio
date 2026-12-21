import { SecHead, Tags } from '@/components/ui';
import { stack } from '@/lib/content';

export default function Stack() {
  return (
    <section id="stack">
      <div className="wrap">
        <SecHead
          eyebrow="Toolkit"
          title={
            <>
              The <em>stack</em>
            </>
          }
          lead="From React front ends to MuleSoft flows to Power Apps, I pick the tool that fits the problem and keeps the system easy to reason about."
        />
        <div className="stack-cols">
          {stack.map((s) => (
            <div key={s.title} className="stack-col reveal">
              <h4>{s.title}</h4>
              <p>{s.sub}</p>
              <Tags items={s.tags} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import Shot from '@/components/Shot';
import { SecHead } from '@/components/ui';
import { uiStates } from '@/lib/content';

export default function States() {
  return (
    <section className="states">
      <div className="wrap">
        <SecHead
          eyebrow="Craft in the details"
          title={
            <>
              Every state, <em>designed</em>
            </>
          }
          lead="Loading, empty, validating, submitting, uploading. The in-between moments got the same attention as the happy path, and every one was captured and documented."
        />
        <div className="state-grid">
          {uiStates.map((s) => (
            <div key={s.title} className="state reveal">
              <Shot img={s.img} alt={`${s.title} state`} caption={s.caption} sizes="(max-width: 560px) 100vw, 240px" />
              <p>
                <b>{s.title}</b>
                <span>{s.sub}</span>
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

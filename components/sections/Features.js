import Shot from '@/components/Shot';
import { Frame, Ticks } from '@/components/ui';
import { features } from '@/lib/content';

export default function Features() {
  return (
    <section id="features" style={{ paddingTop: 0 }}>
      <div className="wrap">
        {features.map((f, i) => (
          <div key={f.title} className={i % 2 ? 'chapter flip reveal' : 'chapter reveal'}>
            <div className="chapter-text">
              <div className="chapter-num">{f.num}</div>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
              <Ticks items={f.ticks} />
            </div>
            {f.shots.length === 1 ? (
              <Frame label={f.shots[0].label}>
                <Shot {...f.shots[0]} sizes="(max-width: 960px) 100vw, 640px" />
              </Frame>
            ) : (
              <div className="duo">
                {f.shots.map((s) => (
                  <Frame key={s.label} label={s.label}>
                    <Shot {...s} sizes="(max-width: 560px) 100vw, 320px" />
                  </Frame>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

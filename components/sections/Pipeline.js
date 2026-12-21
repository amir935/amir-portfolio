import { SecHead } from '@/components/ui';
import { pipeline } from '@/lib/content';

export default function Pipeline() {
  return (
    <section>
      <div className="wrap">
        <SecHead
          eyebrow="Under the hood"
          title={
            <>
              How the RAG pipeline <em>works</em>
            </>
          }
          lead="From a raw PDF to an answer that cites the right paragraph, built end to end on Express, MySQL and Google Gemini."
        />
        <div className="pipeline reveal">
          {pipeline.map((p) => (
            <div key={p.title} className="pipe-step">
              <b>{p.title}</b>
              <span>{p.text}</span>
              <code>{p.code}</code>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

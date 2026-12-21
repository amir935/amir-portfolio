import { SecHead, Ticks } from '@/components/ui';
import { experience } from '@/lib/content';

export default function Experience() {
  return (
    <section id="experience" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <SecHead
          eyebrow="Experience"
          title={
            <>
              Where I&apos;ve <em>worked</em>
            </>
          }
          lead="Across product engineering, enterprise integration and low-code consulting, the common thread is connecting systems so people can get on with their work."
        />
        <div className="timeline">
          {experience.map((job) => (
            <div key={job.role} className="job reveal">
              <div className="when">
                {job.when}
                <span>{job.where}</span>
              </div>
              <div>
                <h3>{job.role}</h3>
                <Ticks items={job.points} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

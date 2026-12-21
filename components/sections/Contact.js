import Image from 'next/image';
import ContactForm from '@/components/ContactForm';
import { img } from '@/lib/images';
import { Arrow } from '@/components/ui';
import { profile } from '@/lib/content';

export function DownloadIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />
    </svg>
  );
}

export default function Contact() {
  return (
    <section id="contact" className="contact" style={{ borderTop: '1px solid var(--line)' }}>
      <div className="wrap">
        <div className="contact-head reveal">
          <span className="eyebrow">Contact</span>
          <h2>
            Let&apos;s build something <em>thoughtful</em>.
          </h2>
          <p className="lead">
            I&apos;m open to AI, full-stack, integration and Power Platform work, whether a full-time role, a consulting
            engagement or a freelance build. Send a message and it lands straight in my inbox.
          </p>
        </div>

        <div className="contact-grid reveal">
          <ContactForm />

          <aside className="contact-side">
            <div className="cv-card">
              <small className="eyebrow">Résumé</small>
              <h3>My latest CV</h3>
              <p>Always the most recent version: experience, projects and certifications in one PDF.</p>
              <a className="btn btn-primary" href={profile.cvUrl} target="_blank" rel="noopener">
                <DownloadIcon /> Download CV
              </a>
            </div>

            <div className="direct">
              <div className="direct-id">
                <Image src={img.amir} alt="" className="avatar sm" sizes="52px" />
                <div>
                  <b>{profile.name}</b>
                  <span>Usually replies within a day</span>
                </div>
              </div>
              <small className="eyebrow">Or reach me directly</small>
              <a href={`mailto:${profile.email}`}>
                {profile.email} <Arrow />
              </a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn <Arrow />
              </a>
              <a href={profile.github} target="_blank" rel="noopener noreferrer">
                GitHub <Arrow />
              </a>
              <span>
                {profile.phone} · {profile.location}
              </span>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

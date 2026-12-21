import Image from 'next/image';
import Shot from '@/components/Shot';
import { DownloadIcon } from '@/components/sections/Contact';
import { Arrow, Frame } from '@/components/ui';
import { heroFacts, profile } from '@/lib/content';
import { img } from '@/lib/images';

export default function Hero() {
  return (
    <header className="hero" id="top">
      <div className="wrap hero-grid">
        <div className="reveal">
          <div className="hero-id">
            <Image src={img.amir} alt={`Portrait of ${profile.name}`} className="avatar" sizes="72px" priority />
            <div>
              <b>{profile.name}</b>
              <span>AI Developer · Full-Stack &amp; Integration</span>
            </div>
          </div>
          <span className="avail">
            <i /> Addis Ababa · Open to remote roles &amp; freelance
          </span>
          <h1>
            Building <em>calm</em>, intelligent software that connects.
          </h1>
          <p className="lead">
            I&apos;m {profile.name}, an AI developer and full-stack &amp; integration engineer. For 5+ years I&apos;ve shipped React
            and Node apps, MuleSoft integrations and Power Platform solutions, and I connect LLMs to real products.
          </p>
          <div className="hero-ctas">
            <a href="#work" className="btn btn-primary">
              View case study <Arrow />
            </a>
            <a href="#contact" className="btn btn-ghost">
              Get in touch
            </a>
            <a href={profile.cvUrl} className="btn btn-ghost" target="_blank" rel="noopener">
              <DownloadIcon /> Download CV
            </a>
          </div>
          <div className="hero-facts">
            {heroFacts.map((f) => (
              <div key={f.label}>
                <b>{f.value}</b>
                <span>{f.label}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="stack-visual reveal">
          <Frame label="evangadi-forum / my-questions" className="f1">
            <Shot img={img.myQuestions} caption="Your topics" sizes="(max-width: 960px) 90vw, 40vw" priority />
          </Frame>
          <Frame label="evangadi-forum / sign-in" className="f2">
            <Shot img={img.login} caption="Sign in" sizes="(max-width: 960px) 90vw, 40vw" priority />
          </Frame>
        </div>
      </div>
    </header>
  );
}

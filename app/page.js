import LightboxProvider from '@/components/Lightbox';
import Effects from '@/components/Effects';
import Nav from '@/components/Nav';
import Hero from '@/components/sections/Hero';
import Marquee from '@/components/sections/Marquee';
import CaseStudy from '@/components/sections/CaseStudy';
import Features from '@/components/sections/Features';
import States from '@/components/sections/States';
import Pipeline from '@/components/sections/Pipeline';
import PowerPlatform from '@/components/sections/PowerPlatform';
import MuleSoft from '@/components/sections/MuleSoft';
import Experience from '@/components/sections/Experience';
import Projects from '@/components/sections/Projects';
import Stack from '@/components/sections/Stack';
import Gallery from '@/components/sections/Gallery';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/sections/Footer';

export default function Home() {
  return (
    <LightboxProvider>
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <CaseStudy />
        <Features />
        <States />
        <Pipeline />
        <PowerPlatform />
        <MuleSoft />
        <Experience />
        <Projects />
        <Stack />
        <Gallery />
        <Contact />
      </main>
      <Footer />
      <Effects />
    </LightboxProvider>
  );
}

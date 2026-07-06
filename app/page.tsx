import { Nav } from '@/components/Nav';
import { Hero } from '@/components/Hero';
import { ValueProps } from '@/components/ValueProps';
import { FeaturedShowcase } from '@/components/FeaturedShowcase';
import { Projects } from '@/components/Projects';
import { Experience } from '@/components/Experience';
import { Skills } from '@/components/Skills';
import { Certifications } from '@/components/Certifications';
import { BlogTeaser } from '@/components/BlogTeaser';
import { Contact } from '@/components/Contact';
import { Footer } from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <ValueProps />
        <FeaturedShowcase />
        <Projects />
        <Experience />
        <Skills />
        <Certifications />
        <BlogTeaser />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

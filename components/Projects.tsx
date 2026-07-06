import { Section } from './Section';
import { SectionHeading } from './SectionHeading';
import { ProjectStack } from './ProjectStack';

export function Projects() {
  return (
    <Section id="projects" className="pt-0 sm:pt-2">
      <SectionHeading eyebrow="Selected work" line1="RECENT" line2="PROJECTS" />
      <ProjectStack />
    </Section>
  );
}

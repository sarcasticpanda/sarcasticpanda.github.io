import { experience } from '@/lib/content';
import { Section } from './Section';
import { SectionHeading } from './SectionHeading';
import { Reveal } from './Reveal';

export function Experience() {
  return (
    <Section id="experience" className="pt-8 sm:pt-10">
      <SectionHeading eyebrow="Where I've shipped" line1="WORK" line2="EXPERIENCE" />

      <div className="mt-10 space-y-4">
        {experience.map((job, i) => (
          <Reveal as="article" key={job.company} delay={i * 0.06}>
            <div className="rounded-2xl border border-hairline bg-ink-700/40 p-6 sm:p-8">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="font-display text-xl font-semibold text-bone sm:text-2xl">
                  {job.company}
                </h3>
                <span className="text-xs uppercase tracking-wider text-mute">
                  {job.period} · {job.location}
                </span>
              </div>
              <p className="mt-1 text-sm font-medium text-orange">{job.role}</p>

              <div className="mt-6 space-y-5">
                {job.points.map((pt) => (
                  <div key={pt.title} className="border-l-2 border-hairline pl-4">
                    <h4 className="text-sm font-semibold text-bone">{pt.title}</h4>
                    <p className="mt-1 text-sm leading-relaxed text-mute">{pt.body}</p>
                    {pt.metric && (
                      <p className="mt-2 inline-block rounded-full bg-orange/10 px-3 py-1 text-xs font-medium text-orange">
                        {pt.metric}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

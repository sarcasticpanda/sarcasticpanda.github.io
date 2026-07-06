import { valueProps } from '@/lib/content';
import { Section } from './Section';
import { SectionHeading } from './SectionHeading';
import { Reveal } from './Reveal';
import { ArrowButton } from './ArrowButton';

const accentStyles = {
  orange: 'bg-orange text-ink shadow-orange/15',
  lime: 'bg-lime text-ink',
  plain: 'bg-ink-700 text-bone border border-hairline',
};

export function ValueProps() {
  return (
    <Section id="approach" className="pb-8 sm:pb-10">
      <SectionHeading eyebrow="How I work" line1="WHAT YOU" line2="GET" />

      <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
        {valueProps.map((card, i) => {
          const isDark = card.accent === 'plain';
          return (
            <Reveal as="article" key={card.title} delay={i * 0.06}>
              <div
                className={`group flex h-full min-h-[230px] flex-col justify-between rounded-2xl p-6 shadow-2xl transition-all duration-500 ease-out hover:-translate-y-1.5 hover:scale-[1.01] ${accentStyles[card.accent]}`}
              >
                <div>
                  <h3 className="font-display text-xl font-semibold">{card.title}</h3>
                  <p className={`mt-3 text-sm leading-relaxed ${isDark ? 'text-mute-light' : 'text-ink/80'}`}>
                    {card.body}
                  </p>
                </div>
                <div className="mt-6 flex justify-end">
                  <ArrowButton tone={isDark ? 'dark' : 'light'} />
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}

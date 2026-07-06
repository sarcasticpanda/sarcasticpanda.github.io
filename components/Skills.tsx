import { skillGroups } from '@/lib/content';
import { Section } from './Section';
import { SectionHeading } from './SectionHeading';
import { Reveal } from './Reveal';
import { resolveTechIcon } from '@/lib/tech';

export function Skills() {
  return (
    <Section id="skills">
      <SectionHeading eyebrow="The toolkit" line1="TECH" line2="STACK" />

      <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-hairline bg-hairline sm:grid-cols-2">
        {skillGroups.map((group, i) => (
          <Reveal key={group.label} delay={(i % 2) * 0.05}>
            <div className="h-full bg-ink-900 p-6">
              <div className="flex items-baseline justify-between">
                <h3 className="font-display text-lg font-semibold text-bone">{group.label}</h3>
                <span className="text-[11px] uppercase tracking-wider text-mute">{group.role}</span>
              </div>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => {
                  const Icon = resolveTechIcon(item);
                  return (
                    <li
                      key={item}
                      className="group/chip inline-flex items-center gap-1.5 rounded-full border border-hairline px-3 py-1.5 text-xs text-mute-light transition-colors hover:border-orange/50 hover:text-bone"
                    >
                      <Icon className="h-3.5 w-3.5 shrink-0 text-mute transition-colors group-hover/chip:text-orange" aria-hidden="true" />
                      {item}
                    </li>
                  );
                })}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

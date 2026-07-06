import { certGroups, hackathons } from '@/lib/content';
import { Section } from './Section';
import { SectionHeading } from './SectionHeading';
import { Reveal } from './Reveal';
import { BadgeIcon, ArrowUpRight } from './icons';

/** Small link chip — "View" opens the certificate image, "Verify" the external badge. */
function CertChip({ href, label, title }: { href: string; label: 'View' | 'Verify'; title: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer noopener"
      aria-label={`${label} certificate: ${title}`}
      className="inline-flex items-center gap-1 rounded-full border border-white/[0.08] px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-mute transition-colors hover:border-orange/50 hover:text-orange"
    >
      {label}
      <ArrowUpRight className="h-3 w-3" />
    </a>
  );
}

// Greedily balance the cert groups into two columns by item count so the two
// sides come out roughly equal height — no CSS multi-column (which fragments
// and can paint oddly), just two plain stacked columns.
function balanceColumns() {
  const cols: (typeof certGroups)[] = [[], []];
  const load = [0, 0];
  [...certGroups]
    .sort((a, b) => b.items.length - a.items.length)
    .forEach((g) => {
      const i = load[0] <= load[1] ? 0 : 1;
      cols[i].push(g);
      load[i] += g.items.length + 2; // + header weight
    });
  return cols;
}

export function Certifications() {
  const columns = balanceColumns();
  return (
    <Section id="certifications">
      <SectionHeading eyebrow="Receipts" line1="CERTIFICATIONS" line2="& CREDENTIALS" />
      <p className="mt-5 max-w-xl text-sm leading-relaxed text-mute">
        A running dump of everything I&apos;ve earned — Oracle Cloud AI, the Vodafone Idea
        Foundation ML program, IBM SkillsBuild, DataCamp, and hands-on internships.
        Verify the badges or open the certificate itself where I&apos;ve got it on file.
      </p>

      {/* Two balanced columns — packs the varied-length cards without the
          equal-height stretching that looked disoriented. */}
      <div className="mt-12 grid grid-cols-1 items-start gap-5 sm:grid-cols-2">
        {columns.map((col, ci) => (
          <div key={ci} className="flex flex-col gap-5">
            {col.map((group, gi) => (
              <Reveal key={group.org} delay={gi * 0.06}>
                <div className="group/card rounded-2xl border border-white/[0.07] bg-black/20 p-6 transition-colors duration-300 hover:border-white/15">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="flex items-center gap-2.5 font-display text-[15px] font-semibold text-bone">
                      <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.03] text-orange/80 transition-colors group-hover/card:text-orange">
                        <BadgeIcon className="h-3.5 w-3.5" />
                      </span>
                      {group.org}
                    </h3>
                    <span className="shrink-0 rounded-full border border-white/[0.08] px-2.5 py-0.5 text-[10px] uppercase tracking-wider text-mute">
                      {group.tag}
                    </span>
                  </div>

                  <ul className="mt-5 space-y-1 border-t border-white/[0.06] pt-4">
                    {group.items.map((cert) => (
                      <li
                        key={cert.title}
                        className="-mx-2 flex items-start gap-3 rounded-lg px-2 py-1.5 transition-colors hover:bg-white/[0.03]"
                      >
                        <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-mute-light/50" />
                        <span className="flex-1">
                          <span className="text-sm text-bone/90">{cert.title}</span>
                          <span className="block text-xs text-mute">
                            {cert.issuer}
                            {cert.year ? ` · ${cert.year}` : ''}
                          </span>
                        </span>
                        <span className="mt-0.5 flex shrink-0 items-center gap-1.5">
                          {cert.file && <CertChip href={cert.file} label="View" title={cert.title} />}
                          {cert.href && <CertChip href={cert.href} label="Verify" title={cert.title} />}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        ))}
      </div>

      {/* Hackathons strip */}
      <Reveal delay={0.1}>
        <div className="mt-12">
          <p className="mb-4 text-xs uppercase tracking-[0.22em] text-mute">Hackathons</p>
          <div className="flex flex-wrap gap-2.5">
            {hackathons.map((h) => {
              const inner = (
                <>
                  {h.name}
                  {h.award && (
                    <span className="rounded-full bg-lime/15 px-2 py-0.5 text-[11px] font-medium text-lime">
                      {h.award}
                    </span>
                  )}
                  {h.file && <ArrowUpRight className="h-3.5 w-3.5 text-mute transition-colors group-hover/hack:text-orange" />}
                </>
              );
              return h.file ? (
                <a
                  key={h.name}
                  href={h.file}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={`View certificate: ${h.name}`}
                  className="group/hack inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-black/20 px-4 py-2 text-sm text-bone transition-colors hover:border-white/20"
                >
                  {inner}
                </a>
              ) : (
                <span
                  key={h.name}
                  className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-black/20 px-4 py-2 text-sm text-bone"
                >
                  {inner}
                </span>
              );
            })}
          </div>
        </div>
      </Reveal>
    </Section>
  );
}

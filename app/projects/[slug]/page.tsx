import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { projects } from '@/lib/content';
import { Nav } from '@/components/Nav';
import { Footer } from '@/components/Footer';
import { Reveal } from '@/components/Reveal';
import { ProjectThumb } from '@/components/ProjectThumb';
import { ArrowUpRight, GithubIcon } from '@/components/icons';
import { resolveTechIcon } from '@/lib/tech';

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return {
    title: `${project.title} — ${project.subtitle}`,
    description: project.summary,
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const idx = projects.findIndex((p) => p.slug === project.slug);
  const next = projects[(idx + 1) % projects.length];

  return (
    <>
      <Nav />
      <main className="shell pb-24 pt-28 sm:pt-32">
        <Reveal>
          <Link href="/#projects" className="text-sm text-mute transition-colors hover:text-orange">
            ← Back to projects
          </Link>
        </Reveal>

        {/* Header */}
        <Reveal>
          <div className="mt-8 border-b border-hairline pb-10">
            <p className="text-xs uppercase tracking-[0.22em] text-orange">{project.domain}</p>
            <h1 className="mt-3 font-display text-4xl font-bold uppercase leading-[0.95] tracking-tight text-bone sm:text-6xl">
              {project.title}
            </h1>
            <p className="mt-4 max-w-2xl text-lg text-mute">{project.subtitle}</p>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <span className="text-xs uppercase tracking-wider text-mute">{project.period}</span>
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="group inline-flex items-center gap-2 rounded-full border border-hairline px-4 py-2 text-sm text-bone transition-colors hover:border-orange hover:text-orange"
                >
                  <GithubIcon className="h-4 w-4" />
                  View source
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-2 rounded-full bg-orange px-4 py-2 text-sm font-semibold text-ink transition-colors hover:bg-orange-600"
                >
                  Live demo
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>
        </Reveal>

        {/* Cover */}
        <Reveal delay={0.05}>
          <ProjectThumb
            accent={project.accent}
            label={project.domain}
            src={project.coverLayout === 'stack' ? undefined : project.cover}
            stack={project.coverLayout === 'stack' ? project.gallery : undefined}
            focus={project.coverFocus}
            bleed={project.coverBleed}
            className="mt-10 h-56 w-full sm:h-80 lg:h-[26rem]"
          />
        </Reveal>

        {/* Metrics */}
        {project.metrics && (
          <Reveal delay={0.05}>
            <dl className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {project.metrics.map((m) => (
                <div key={m.label} className="rounded-2xl border border-hairline bg-ink-700/40 p-6">
                  <dd className="font-display text-2xl font-semibold text-bone">{m.value}</dd>
                  <dt className="mt-1 text-xs uppercase tracking-wider text-mute">{m.label}</dt>
                </div>
              ))}
            </dl>
          </Reveal>
        )}

        {/* Overview + highlights */}
        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-[1.6fr_1fr]">
          <Reveal>
            <div>
              <h2 className="font-display text-sm uppercase tracking-[0.2em] text-mute">Overview</h2>
              <p className="mt-4 text-lg leading-relaxed text-bone/90">{project.summary}</p>
              <ul className="mt-8 space-y-5">
                {project.highlights.map((h) => (
                  <li key={h} className="flex gap-4 border-l-2 border-orange/40 pl-4">
                    <p className="text-sm leading-relaxed text-mute">{h}</p>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.05}>
            <div className="rounded-2xl border border-hairline bg-ink-700/40 p-6">
              <h2 className="font-display text-sm uppercase tracking-[0.2em] text-mute">Tech stack</h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {project.tech.map((t) => {
                  const Icon = resolveTechIcon(t);
                  return (
                    <li key={t} className="inline-flex items-center gap-1.5 rounded-full border border-hairline px-3 py-1.5 text-xs text-mute-light">
                      <Icon className="h-3.5 w-3.5 shrink-0 text-mute" aria-hidden="true" />
                      {t}
                    </li>
                  );
                })}
              </ul>
            </div>
          </Reveal>
        </div>

        {/* Gallery */}
        {project.gallery && project.gallery.length > 0 && (
          <div className="mt-20">
            <Reveal>
              <h2 className="font-display text-sm uppercase tracking-[0.2em] text-mute">Screens & results</h2>
            </Reveal>
            <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2">
              {project.gallery.map((shot, i) => (
                <Reveal key={shot.src} delay={(i % 2) * 0.05}>
                  <figure className="group overflow-hidden rounded-2xl border border-hairline bg-ink-800">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={shot.src}
                      alt={shot.caption}
                      loading="lazy"
                      className="w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                    <figcaption className="border-t border-hairline px-5 py-4 text-xs leading-relaxed text-mute">
                      {shot.caption}
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>
        )}

        {/* Next project */}
        <Reveal delay={0.05}>
          <Link
            href={`/projects/${next.slug}/`}
            className="group mt-20 flex items-center justify-between gap-4 border-t border-hairline pt-8"
          >
            <div>
              <p className="text-xs uppercase tracking-wider text-mute">Next project</p>
              <p className="mt-1 font-display text-2xl font-semibold text-bone group-hover:text-orange">
                {next.title}
              </p>
            </div>
            <ArrowUpRight className="h-6 w-6 text-mute transition-colors group-hover:text-orange" />
          </Link>
        </Reveal>
      </main>
      <Footer />
    </>
  );
}

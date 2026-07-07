'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion, useScroll, useSpring, useTransform, useReducedMotion } from 'framer-motion';
import { projects, type Project } from '@/lib/content';
import { resolveTechIcon } from '@/lib/tech';
import { ProjectThumb } from './ProjectThumb';
import { ArrowUpRight } from './icons';

/**
 * Sticky-stacked project cards. Each card pins near the top and the next card
 * scrolls up and stacks over it (earlier cards peek + scale down slightly).
 */
export function ProjectStack() {
  return (
    <div className="relative mt-8">
      {projects.map((p, i) => (
        <StackCard key={p.slug} project={p} index={i} total={projects.length} />
      ))}
    </div>
  );
}

function StackCard({ project, index, total }: { project: Project; index: number; total: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const router = useRouter();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 110px', 'end 180px'],
  });
  // Card shrinks + dims a touch as the next one covers it.
  const rawScale = useTransform(scrollYProgress, [0, 1], [1, 0.94]);
  const scale = useSpring(rawScale, { stiffness: 220, damping: 34, mass: 0.22 });

  const topOffset = 48 + index * 9;
  const isLast = index === total - 1;

  const accentText =
    project.accent === 'orange' ? 'text-orange' : project.accent === 'lime' ? 'text-lime' : 'text-mute';
  const glow =
    project.accent === 'orange'
      ? 'radial-gradient(closest-side, rgba(240,100,43,0.38), transparent)'
      : project.accent === 'lime'
        ? 'radial-gradient(closest-side, rgba(200,243,29,0.35), transparent)'
        : 'radial-gradient(closest-side, rgba(182,180,189,0.20), transparent)';

  return (
    <div
      ref={ref}
      className="sticky"
      style={{ top: topOffset, zIndex: index + 1, marginBottom: isLast ? 0 : '2rem' }}
    >
      <motion.div style={reduce ? undefined : { scale }} className="group/card relative origin-top will-change-transform">
        {/* Ambient accent glow on hover */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-3 rounded-[2.2rem] opacity-0 blur-2xl transition-opacity duration-500 group-hover/card:opacity-70"
          style={{ background: glow }}
        />
        <div
          onClick={(e) => {
            if ((e.target as HTMLElement).closest('a, button')) return;
            router.push(`/projects/${project.slug}/`);
          }}
          className="cursor-pointer relative grid grid-cols-1 gap-6 overflow-hidden rounded-3xl border border-hairline bg-ink-800 p-6 shadow-xl shadow-black/30 transition-colors duration-300 hover:border-orange/40 md:grid-cols-[1fr_1.05fr] md:gap-10 md:p-9"
        >
          {/* Left — content */}
          <div className="flex flex-col">
            <div className="flex items-center gap-3">
              <span
                className={`font-display text-sm font-semibold tabular-nums ${accentText} opacity-80`}
              >
                {String(index + 1).padStart(2, '0')}
              </span>
              <span className={`text-[11px] uppercase tracking-[0.18em] ${accentText}`}>{project.domain}</span>
              <span className="text-[11px] uppercase tracking-wider text-mute-dark">· {project.period}</span>
            </div>

            <h3 className="mt-4 font-display text-3xl font-bold uppercase leading-[0.95] tracking-tight text-bone sm:text-4xl">
              {project.title}
            </h3>
            <p className="mt-1.5 text-sm font-medium text-mute-light">{project.subtitle}</p>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-mute">{project.summary}</p>

            {/* Tech icons */}
            <ul className="mt-5 flex flex-wrap gap-2">
              {project.tech.slice(0, 7).map((t) => {
                const Icon = resolveTechIcon(t);
                return (
                  <li
                    key={t}
                    title={t}
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-hairline bg-ink-700 text-mute-light transition-colors group-hover/card:text-bone"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                    <span className="sr-only">{t}</span>
                  </li>
                );
              })}
            </ul>

            <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 pt-6 text-sm font-medium">
              <Link
                href={`/projects/${project.slug}/`}
                className="inline-flex items-center gap-2 text-bone hover:text-orange"
              >
                <span className="relative">
                  View project
                  <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-orange transition-all duration-300 group-hover/card:w-full" />
                </span>
                <ArrowUpRight className="h-4 w-4 text-orange transition-transform duration-300 group-hover/card:translate-x-0.5 group-hover/card:-translate-y-0.5" />
              </Link>
              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-1.5 text-orange hover:text-orange-600 transition-colors"
                >
                  Live demo
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>

          {/* Right — thumbnail + metrics */}
          <div className="flex flex-col gap-4">
            <ProjectThumb
              accent={project.accent}
              label={project.domain}
              src={project.coverLayout === 'stack' ? undefined : project.cover}
              stack={project.coverLayout === 'stack' ? project.gallery : undefined}
              focus={project.coverFocus}
              bleed={project.coverBleed}
              className="h-44 w-full sm:h-52 md:h-full md:min-h-[224px]"
            />
            {project.metrics && (
              <dl className="grid grid-cols-3 gap-2">
                {project.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="rounded-xl border border-hairline bg-ink-900/60 p-3 transition-colors group-hover/card:border-hairline/80"
                  >
                    <dd className="font-display text-sm font-semibold text-bone">{m.value}</dd>
                    <dt className="mt-0.5 text-[10px] uppercase tracking-wider text-mute">{m.label}</dt>
                  </div>
                ))}
              </dl>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
}

'use client';

/* eslint-disable @next/next/no-img-element */
import { useRef } from 'react';
import Link from 'next/link';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from './icons';

const stats = [
  { value: '500+', label: 'Concurrent users in production' },
  { value: '200–500+', label: 'People tracked per frame' },
  { value: '30 min', label: 'Forward risk forecasting' },
];

/**
 * Full-bleed featured showcase (CargoX-style): a real production screenshot as a
 * cinematic background with big overlaid type, live stats and a "Get in touch" pill.
 */
export function FeaturedShowcase() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  // Slow parallax drift on the background.
  const y = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);
  const scale = useTransform(scrollYProgress, [0, 1], [1.08, 1.17]);

  return (
    <section ref={ref} className="relative mb-0 mt-6 overflow-hidden sm:mt-8">
      {/* Background image with parallax */}
      <div className="absolute inset-0">
        <motion.img
          src="/projects/rakshak/dashboard.png"
          alt="Rakshak — real-time multi-camera crowd monitoring"
          style={reduce ? undefined : { y, scale }}
          className="h-full w-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-ink-900/50" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink-900 via-ink-900/62 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-transparent to-ink-900/54" />
      </div>

      {/* Content */}
      <div className="shell relative py-12 sm:py-16 lg:py-20">
        <motion.div
          initial={reduce ? undefined : { opacity: 0.9, y: 14 }}
          whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 1.05, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="text-xs uppercase tracking-[0.3em] text-orange">Live in the wild · Computer Vision</p>
          <h2 className="mt-4 max-w-3xl font-display text-4xl font-bold uppercase leading-[0.95] tracking-tight text-bone sm:text-6xl lg:text-7xl">
            Real-time AI,
            <span className="block text-orange">actually shipped.</span>
          </h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-mute-light sm:text-lg">
            Rakshak turns raw CCTV into a live stampede-risk signal — detecting hundreds of
            people per frame and forecasting danger 30 minutes out. Not a notebook demo; a system built to run.
          </p>

          {/* Stats */}
          <dl className="mt-10 flex flex-wrap gap-x-12 gap-y-6">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={reduce ? undefined : { opacity: 0.88, y: 12 }}
                whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.15 + i * 0.1 }}
              >
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-display text-3xl font-bold text-bone sm:text-4xl">{s.value}</dd>
                <p className="mt-1 max-w-[10rem] text-xs uppercase tracking-wider text-mute">{s.label}</p>
              </motion.div>
            ))}
          </dl>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              href="/projects/rakshak/"
              className="inline-flex items-center gap-2 rounded-full bg-bone px-6 py-3 text-sm font-semibold text-ink transition-transform hover:-translate-y-0.5"
            >
              See the build
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-bone backdrop-blur-sm transition-colors hover:border-orange hover:text-orange"
            >
              Get in touch
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href="/resume.pdf"
              download="Saubhagya_Kashyap_Resume.pdf"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-bone backdrop-blur-sm transition-colors hover:border-orange hover:text-orange"
            >
              Download Resume
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

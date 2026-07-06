'use client';

import { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';

type SectionHeadingProps = {
  line1: string;
  line2: string;
  eyebrow?: string;
  align?: 'left' | 'center';
  id?: string;
};

/**
 * The signature Sawad heading: two-line uppercase display type,
 * first line white, second line near-invisible outline-grey.
 * Each line rises out of a clip mask with a small stagger.
 *
 * All three elements (eyebrow + two lines) are driven off a SINGLE
 * `useInView` observer on the container — using three separate
 * `whileInView` observers occasionally raced and left a line stuck
 * translated out of its clip mask (a blank heading).
 */
export function SectionHeading({ line1, line2, eyebrow, align = 'left', id }: SectionHeadingProps) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px 260px 0px', amount: 0.01 });

  const Line = ({ text, className, delay }: { text: string; className: string; delay: number }) => {
    if (reduce) return <span className={`block ${className}`}>{text}</span>;
    return (
      <span className="block overflow-hidden pb-[0.08em]">
        <motion.span
          className={`block ${className}`}
          initial={reduce ? false : { y: '108%', opacity: 0, filter: 'blur(6px)' }}
          animate={reduce ? undefined : inView ? { y: '0%', opacity: 1, filter: 'blur(0px)' } : { y: '108%', opacity: 0, filter: 'blur(6px)' }}
          transition={{ type: 'spring', stiffness: 130, damping: 22, mass: 0.85, delay }}
        >
          {text}
        </motion.span>
      </span>
    );
  };

  return (
    <div ref={ref} className={align === 'center' ? 'text-center' : ''}>
      {eyebrow && (
        <motion.p
          className="mb-4 text-xs uppercase tracking-[0.22em] text-mute"
          initial={reduce ? false : { opacity: 0, y: 8, filter: 'blur(3px)' }}
          animate={reduce ? undefined : inView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : { opacity: 0, y: 8, filter: 'blur(3px)' }}
          transition={{ type: 'spring', stiffness: 135, damping: 22, mass: 0.75, delay: 0.02 }}
        >
          {eyebrow}
        </motion.p>
      )}
      <h2 id={id} className="section-heading">
        <Line text={line1} className="line-1" delay={0.06} />
        <Line text={line2} className="line-2" delay={0.2} />
      </h2>
    </div>
  );
}

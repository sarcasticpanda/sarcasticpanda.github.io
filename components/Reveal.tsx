'use client';

import { motion, useInView, useReducedMotion } from 'framer-motion';
import { useRef } from 'react';
import type { ReactNode } from 'react';

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: 'div' | 'li' | 'section' | 'article';
  amount?: 'some' | 'all' | number;
};

/**
 * Scroll-reveal wrapper — fade + slide-up as the element enters the viewport.
 * Respects prefers-reduced-motion (renders static).
 */
export function Reveal({ children, className, delay = 0, as = 'div', amount = 'some' }: RevealProps) {
  const reduce = useReducedMotion();
  const ref = useRef<any>(null);
  const inView = useInView(ref, {
    once: true,
    margin: '0px 0px -12% 0px',
    amount,
  });
  const MotionTag = motion[as];

  if (reduce) {
    const Tag = as;
    return <Tag className={className}>{children}</Tag>;
  }

  return (
    <MotionTag
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: 16, scale: 0.99, filter: 'blur(6px)' }}
      animate={inView ? { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' } : undefined}
      transition={{
        type: 'tween',
        duration: 0.45,
        ease: [0.16, 1, 0.3, 1],
        delay,
      }}
      style={{ transformOrigin: '50% 0%' }}
    >
      {children}
    </MotionTag>
  );
}

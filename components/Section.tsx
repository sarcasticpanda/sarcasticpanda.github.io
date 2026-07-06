import type { ReactNode } from 'react';

type SectionProps = {
  id?: string;
  children: ReactNode;
  className?: string;
};

/** Consistent vertical rhythm + generous dark negative space between sections. */
export function Section({ id, children, className = '' }: SectionProps) {
  return (
    <section id={id} className={`shell scroll-mt-24 py-[73px] sm:py-[105px] ${className}`}>
      {children}
    </section>
  );
}

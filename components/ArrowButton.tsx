import { ArrowUpRight } from './icons';

type ArrowButtonProps = {
  size?: 'sm' | 'md';
  tone?: 'dark' | 'orange' | 'light';
  className?: string;
};

const sizes = {
  sm: 'h-9 w-9',
  md: 'h-11 w-11',
};

const tones = {
  dark: 'bg-ink-700 text-bone group-hover:bg-orange group-hover:text-ink',
  orange: 'bg-orange text-ink group-hover:bg-bone',
  light: 'bg-bone text-ink group-hover:bg-orange group-hover:text-ink',
};

/**
 * Circular arrow button used on cards and list rows.
 * Purely decorative (the parent link is the real target) — hover driven by `.group`.
 */
export function ArrowButton({ size = 'md', tone = 'dark', className = '' }: ArrowButtonProps) {
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-full transition-all duration-300 group-hover:rotate-45 ${sizes[size]} ${tones[tone]} ${className}`}
      aria-hidden="true"
    >
      <ArrowUpRight className="h-4 w-4" />
    </span>
  );
}

/* eslint-disable @next/next/no-img-element */
type GalleryImg = { src: string; caption: string };

type ProjectThumbProps = {
  accent: 'orange' | 'lime' | 'plain';
  label: string;
  className?: string;
  /** Real screenshot to render instead of the gradient placeholder. */
  src?: string;
  /** When provided, renders a fanned collage — first image in front, the rest behind. */
  stack?: GalleryImg[];
  /** object-position for the screenshot (default 'top'). */
  focus?: 'top' | 'center' | 'bottom';
  /** Full-bleed photo (skip the browser-window chrome). */
  bleed?: boolean;
};

const accentBg = {
  orange: 'from-orange to-orange-600 text-ink',
  lime: 'from-lime to-[#9fc617] text-ink',
  plain: 'from-ink-600 to-ink-700 text-mute border border-hairline',
};

const accentRing = {
  orange: 'shadow-[0_0_0_1px_rgba(240,100,43,0.30)]',
  lime: 'shadow-[0_0_0_1px_rgba(200,243,29,0.22)]',
  plain: 'shadow-[0_0_0_1px_rgba(182,180,189,0.12)]',
};

const focusClass = {
  top: 'object-top',
  center: 'object-center',
  bottom: 'object-bottom',
};

/**
 * Project thumbnail. Renders — in priority order:
 *  1. a fanned image collage (`stack`) — the featured shot in front, others behind,
 *  2. a real screenshot (`src`) inside a subtle browser-window frame (or full-bleed via `bleed`),
 *  3. a styled gradient placeholder (fallback).
 */
export function ProjectThumb({
  accent,
  label,
  className = '',
  src,
  stack,
  focus = 'top',
  bleed = false,
}: ProjectThumbProps) {
  // Fanned "front + behind" collage.
  if (stack && stack.length > 1) {
    const [front, ...behind] = stack;
    return (
      <span className={`relative block overflow-hidden rounded-xl bg-ink-900 ${className}`}>
        {behind.slice(0, 3).map((img, i) => {
          const transforms = [
            'rotate-[-7deg] -translate-x-[14%] -translate-y-[6%] scale-[0.82]',
            'rotate-[6deg] translate-x-[15%] -translate-y-[9%] scale-[0.8]',
            'rotate-[-3deg] translate-x-[4%] translate-y-[10%] scale-[0.86]',
          ];
          return (
            <img
              key={img.src}
              src={img.src}
              alt=""
              aria-hidden="true"
              className={`absolute left-1/2 top-1/2 w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-lg border border-hairline opacity-60 shadow-lg shadow-black/40 ${transforms[i]}`}
            />
          );
        })}
        <img
          src={front.src}
          alt={label}
          className="absolute left-1/2 top-1/2 w-[74%] -translate-x-1/2 -translate-y-1/2 rounded-lg border border-white/10 bg-ink-900 shadow-2xl shadow-black/60"
        />
        <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-900/70 via-transparent to-transparent" />
      </span>
    );
  }

  // Real screenshot / photo.
  if (src) {
    const image = (
      <>
        <img
          src={src}
          alt={label}
          className={`h-full w-full object-cover ${focusClass[focus]} transition-transform duration-[900ms] ease-out group-hover/card:scale-[1.05] group-hover/thumb:scale-[1.05]`}
        />
        <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-900/55 via-transparent to-transparent" />
      </>
    );

    // Full-bleed photo (e.g. the logistics cover) — no window chrome.
    if (bleed) {
      return (
        <span
          className={`group/thumb relative block overflow-hidden rounded-xl border border-hairline bg-ink-900 ${accentRing[accent]} ${className}`}
        >
          {image}
        </span>
      );
    }

    // Screenshot framed as a browser window — reads as a real product shot.
    return (
      <span
        className={`group/thumb relative flex flex-col overflow-hidden rounded-xl border border-hairline bg-ink-900 ${accentRing[accent]} ${className}`}
      >
        <span className="flex shrink-0 items-center gap-1.5 border-b border-hairline bg-ink-800/90 px-3 py-2">
          <span className="h-2 w-2 rounded-full bg-[#ff5f57]/75" />
          <span className="h-2 w-2 rounded-full bg-[#febc2e]/75" />
          <span className="h-2 w-2 rounded-full bg-[#28c840]/75" />
          <span className="ml-2 hidden h-2.5 flex-1 rounded-full bg-white/[0.05] sm:block" />
        </span>
        <span className="relative min-h-0 flex-1 overflow-hidden">{image}</span>
      </span>
    );
  }

  // Gradient placeholder fallback.
  return (
    <span
      className={`relative items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br ${accentBg[accent]} ${className}`}
    >
      <span className="absolute inset-0 opacity-20 [background:repeating-linear-gradient(135deg,transparent,transparent_6px,rgba(0,0,0,0.3)_6px,rgba(0,0,0,0.3)_7px)]" />
      <span className="relative px-2 text-center text-[10px] font-semibold uppercase leading-tight tracking-wide">
        {label}
      </span>
    </span>
  );
}

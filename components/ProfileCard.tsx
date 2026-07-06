import { profile, socials } from '@/lib/content';
import { socialIconMap, ArrowUpRight } from './icons';

/**
 * Hero profile card (Sawad "Left" column).
 * The portrait is a CSS duotone placeholder — drop a real photo at
 * /public/portrait.jpg and set USE_PHOTO to true to use it.
 */
const USE_PHOTO = true;

export function ProfileCard() {
  return (
    <div className="relative">
      {/* Blurred panda identity behind the portrait card. */}
      <img
        src="/portrait.jpg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -left-36 top-0 z-0 h-[22rem] w-[22rem] -rotate-6 rounded-full object-cover opacity-[0.55] blur-md grayscale"
      />
      {/* Dashed decorative arc (Sawad signature) */}
      <svg
        className="pointer-events-none absolute -left-6 -top-6 z-20 h-28 w-28 text-orange/65"
        viewBox="0 0 100 100"
        fill="none"
        aria-hidden="true"
      >
        <path d="M6 94 A88 88 0 0 1 94 6" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 6" strokeLinecap="round" />
      </svg>

      <div className="relative z-10 overflow-hidden rounded-[26px] border border-hairline bg-ink-800/80 p-4 shadow-2xl shadow-black/50 backdrop-blur-sm transition-all duration-700 ease-out hover:-translate-y-1 hover:border-orange/30">
        {/* Portrait */}
        <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
          {USE_PHOTO ? (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/portrait.jpg"
                alt=""
                aria-hidden="true"
                className="absolute inset-0 h-full w-full scale-110 object-cover opacity-50 blur-md [filter:grayscale(1)_blur(9px)_contrast(1.25)]"
              />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/portrait-face.png"
                alt={profile.name}
                className="relative h-full w-full object-cover object-center [filter:contrast(1.06)_saturate(1.02)]"
              />
              {/* Orange duotone treatment (Sawad signature) */}
              <span className="pointer-events-none absolute inset-0 bg-gradient-to-br from-orange/18 via-transparent to-lime/5 mix-blend-soft-light" />
              <img
                src="/portrait.jpg"
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute -left-12 top-2 h-48 w-48 rounded-full object-cover opacity-[0.2] blur-sm grayscale mix-blend-screen"
              />
              <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-900/48 via-transparent to-transparent" />
            </>
          ) : (
            <div className="relative flex h-full w-full items-center justify-center bg-gradient-to-br from-orange via-orange-600 to-[#4b1d10]">
              <div className="absolute inset-0 opacity-30 [background:repeating-linear-gradient(135deg,transparent,transparent_8px,rgba(0,0,0,0.25)_8px,rgba(0,0,0,0.25)_9px)]" />
              <span className="font-display text-7xl font-bold text-ink/90">SK</span>
            </div>
          )}

          {/* Floating circular badge */}
          <div className="animate-float-soft absolute bottom-3 right-3 flex h-11 w-11 items-center justify-center rounded-full bg-ink text-orange shadow-lg ring-1 ring-orange/40 backdrop-blur-sm">
            <ArrowUpRight className="h-5 w-5" />
          </div>
        </div>

        {/* Name + bio */}
        <div className="px-2 pb-1 pt-5 text-center">
          <h1 className="font-display text-2xl font-bold tracking-tight text-bone">{profile.name}</h1>
          <p className="mx-auto mt-2 max-w-[22rem] text-sm leading-relaxed text-mute">
            {profile.bioShort}
          </p>

          {/* Social row */}
          <div className="mt-4 flex items-center justify-center gap-2">
            {socials.map(({ label, href, icon }) => {
              const Icon = socialIconMap[icon as keyof typeof socialIconMap];
              return (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel="noreferrer noopener"
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-hairline text-mute transition-all duration-300 hover:-translate-y-0.5 hover:border-orange hover:text-orange"
                >
                  <Icon className="h-4 w-4" />
                </a>
              );
            })}
          </div>
        </div>
      </div>

      {/* CTA pill */}
      <a
        href="#contact"
        className="absolute -bottom-4 left-4 z-20 inline-flex items-center gap-2 rounded-full bg-orange px-4 py-2 text-sm font-semibold text-ink shadow-lg shadow-orange/25 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-orange/40"
      >
        Let’s Connect
        <ArrowUpRight className="h-4 w-4" />
      </a>
    </div>
  );
}

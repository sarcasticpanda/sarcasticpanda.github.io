/* eslint-disable @next/next/no-img-element */
import { profile, stats, heroBento } from '@/lib/content';
import { ProfileCard } from './ProfileCard';
import { ArrowButton } from './ArrowButton';
import { Reveal } from './Reveal';

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-[85.5px]">
      <img
        src="/portrait.jpg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute left-[4%] top-16 hidden h-[560px] w-[560px] -rotate-6 rounded-full object-cover opacity-[0.16] blur-xl grayscale lg:block"
      />
      {/* Soft moving accent light behind the headline */}
      <div
        className="animate-aurora pointer-events-none absolute -top-28 right-[-8%] h-[520px] w-[680px] opacity-[0.16] blur-3xl"
        style={{ background: 'radial-gradient(ellipse, #F0642B 0%, transparent 68%)' }}
        aria-hidden="true"
      />
      <div
        className="animate-aurora pointer-events-none absolute top-44 -left-40 h-[460px] w-[620px] opacity-[0.12] blur-3xl [animation-delay:3s]"
        style={{ background: 'radial-gradient(ellipse, #BFF21F 0%, transparent 70%)' }}
        aria-hidden="true"
      />
      <div className="shell relative z-10 grid grid-cols-1 items-start gap-12 lg:grid-cols-[minmax(0,340px)_minmax(0,1fr)] lg:gap-14">
        {/* Left — profile card */}
        <Reveal className="mx-auto w-full max-w-[340px] lg:mx-0 lg:pt-1">
          <ProfileCard />
        </Reveal>

        {/* Right — headline, intro, stats, bento */}
        <div>
          <Reveal>
            <p className="mb-3 text-xs uppercase tracking-[0.22em] text-mute">
              {profile.roleLine}
            </p>
            <h2 className="section-heading text-display-xl">
              <span className="line-1">{profile.heroLine1}</span>
              <span className="line-2 [text-shadow:0_1px_26px_rgba(240,100,43,0.12)]">{profile.heroLine2}</span>
            </h2>
          </Reveal>

          <Reveal delay={0.05}>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-mute sm:text-lg">
              {profile.intro}
            </p>
          </Reveal>

          {/* Stats */}
          <Reveal delay={0.1}>
            <dl className="mt-9 flex flex-wrap gap-x-10 gap-y-5">
              {stats.map((s) => (
                <div key={s.label}>
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="font-display text-stat font-semibold text-bone">{s.value}</dd>
                  <p className="mt-1 text-xs uppercase tracking-wider text-mute">{s.label}</p>
                </div>
              ))}
            </dl>
          </Reveal>

          {/* Bento cards */}
          <Reveal delay={0.15}>
            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {heroBento.map((card) => {
                const isOrange = card.accent === 'orange';
                return (
                  <div
                    key={card.label}
                    className={`group relative flex min-h-[132px] flex-col justify-between overflow-hidden rounded-2xl p-5 shadow-2xl transition-all duration-500 ease-out hover:-translate-y-1 hover:scale-[1.015] ${
                      isOrange
                        ? 'bg-orange text-ink shadow-orange/20'
                        : 'bg-lime text-ink shadow-lime/20'
                    }`}
                  >
                    <div className="absolute -right-6 -top-8 h-24 w-24 rounded-full bg-black/10 transition-transform duration-700 group-hover:scale-125" />
                    <p className="relative max-w-[80%] font-display text-lg font-semibold leading-tight">
                      {card.label}
                    </p>
                    <div className="relative flex justify-end">
                      <ArrowButton
                        tone="light"
                        size="sm"
                        className="!bg-ink/90 !text-bone shadow-lg shadow-black/20 group-hover:!bg-ink"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

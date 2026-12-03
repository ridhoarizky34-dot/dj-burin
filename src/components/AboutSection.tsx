import { ABOUT_STATS } from '../data/epkData';

export function AboutSection() {
  return (
    <section id="about" className="py-16 md:py-20 border-b border-outline-variant">
      <div className="max-w-7xl mx-auto px-5 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 flex flex-col gap-4">
          <span className="font-mono text-[11px] leading-4 uppercase text-primary tracking-[0.18em]">
            About &amp; Experience
          </span>
          <h2 className="font-headline text-[28px] leading-[34px] md:text-[40px] md:leading-[48px] font-bold tracking-[-0.015em] text-on-surface text-balance">
            Twelve years shaping late-night rooms and mainstage systems.
          </h2>
          <p className="font-body text-[16px] leading-[26px] text-on-surface-variant max-w-prose text-pretty">
            Splitting time between Berlin and London, Kai Vance bridges raw analog percussion with
            wide-screen melodic tension. Known for extended four-hour club narratives and
            high-impact 90-minute festival slots, every performance pairs four CDJ-3000 decks with
            live modular synthesis.
          </p>
          <p className="font-body text-[14px] leading-[22px] text-on-surface-variant max-w-prose text-pretty">
            Releases on Afterlife, Drumcode, and his own imprint, Substrata Audio, have earned
            regular rotation from the scene’s leading selectors and headlining appearances across
            Europe, North America, and Japan.
          </p>
        </div>

        <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-4">
          {ABOUT_STATS.map((stat) => (
            <div
              key={stat.label}
              className="bg-surface-container border border-outline-variant rounded-[12px] p-6 flex items-baseline justify-between gap-4"
            >
              <div>
                <p className="font-headline text-[28px] leading-[34px] md:text-[40px] md:leading-[48px] font-bold tracking-[-0.015em] text-on-surface tabular-nums">
                  {stat.value}
                </p>
                <p className="font-body text-[14px] leading-[22px] text-on-surface-variant mt-1">
                  {stat.label}
                </p>
              </div>
              <span className="font-mono text-[11px] leading-4 text-primary uppercase tracking-[0.06em] whitespace-nowrap shrink-0">
                {stat.tag}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

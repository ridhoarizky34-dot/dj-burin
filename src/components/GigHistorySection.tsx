import { useState } from 'react';
import { GIG_HISTORY, type GigCategory } from '../data/epkData';

type GigFilter = 'all' | GigCategory;

const FILTER_OPTIONS: { value: GigFilter; label: string }[] = [
  { value: 'all', label: 'Semua' },
  { value: 'festival', label: 'Festival' },
  { value: 'club', label: 'Klub' },
];

export function GigHistorySection() {
  const [filter, setFilter] = useState<GigFilter>('all');

  const visibleGigs =
    filter === 'all'
      ? GIG_HISTORY
      : GIG_HISTORY.filter((gig) => gig.type === filter);

  return (
    <section id="gigs" className="py-16 md:py-20 border-b border-outline-variant">
      <div className="max-w-7xl mx-auto px-5 md:px-12 flex flex-col gap-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="flex flex-col gap-2">
            <span className="font-mono text-[11px] leading-4 uppercase text-primary tracking-[0.18em]">
              Riwayat Panggung / Venue Terdahulu
            </span>
            <h2 className="font-headline text-[28px] leading-[34px] md:text-[40px] md:leading-[48px] font-bold tracking-[-0.015em] text-on-surface text-balance">
              Jadwal &amp; Panggung Pilihan
            </h2>
          </div>

          {/* Interactive Segmented Filter Control */}
          <div
            className="inline-flex items-center gap-1 p-1 bg-surface-container border border-outline-variant rounded-[8px] self-start md:self-auto"
            role="group"
            aria-label="Filter riwayat panggung berdasarkan jenis venue"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = filter === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setFilter(option.value)}
                  className={`px-3.5 py-2 rounded-[6px] font-mono text-[11px] leading-4 uppercase tracking-[0.06em] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                    isActive
                      ? 'bg-primary-container text-on-primary-container border border-primary/60'
                      : 'text-on-surface-variant hover:text-on-surface border border-transparent'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Chronological Timeline List */}
        <ol className="relative border-l border-outline-variant ml-2 md:ml-3 flex flex-col gap-4">
          {visibleGigs.map((gig) => (
            <li key={gig.id} className="relative pl-7 md:pl-10">
              <span
                className={`absolute -left-[5px] top-6 w-2.5 h-2.5 rounded-full ring-4 ring-surface ${
                  gig.highlight ? 'bg-primary' : 'bg-outline'
                }`}
                aria-hidden="true"
              />
              <div className="bg-surface-container border border-outline-variant rounded-[12px] p-5 md:px-6 md:py-5 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-4 items-center transition-colors duration-150 hover:border-outline/60">
                <span
                  className={`md:col-span-2 font-mono text-[13px] leading-5 tabular-nums uppercase ${
                    gig.highlight ? 'text-primary' : 'text-on-surface-variant'
                  }`}
                >
                  {gig.date}
                </span>
                <div className="md:col-span-5">
                  <h3 className="font-title text-[18px] leading-[26px] font-semibold text-on-surface">
                    {gig.venue}
                  </h3>
                  <p className="font-body text-[14px] leading-[22px] text-on-surface-variant">
                    {gig.slot}
                  </p>
                </div>
                <span className="md:col-span-3 font-body text-[14px] leading-[22px] text-on-surface-variant">
                  {gig.city}
                </span>
                <div className="md:col-span-2 md:text-right">
                  <span
                    className={`font-mono text-[11px] leading-4 uppercase tracking-[0.08em] ${
                      gig.type === 'festival'
                        ? 'text-primary'
                        : 'text-on-surface-variant'
                    }`}
                  >
                    {gig.type === 'festival' ? 'Festival' : 'Klub'}
                  </span>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

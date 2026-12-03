import { useState } from 'react';
import { ArrowRight, Play, Disc3 } from 'lucide-react';
import { ARTIST_NAME, GENRE_FOCUS, HERO_MEDIA } from '../data/epkData';

export function HeroSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section className="relative overflow-hidden border-b border-outline-variant">
      <div className="relative min-h-[560px] md:min-h-[640px] flex items-end">
        {!imgError ? (
          <img
            src={HERO_MEDIA.imageUrl}
            alt={HERO_MEDIA.alt}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
        ) : (
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-br from-surface-container-high via-surface to-primary-container/40 flex items-center justify-end pr-16"
          >
            <Disc3 className="w-48 h-48 text-primary/15" />
          </div>
        )}

        {/* Measured Contrast Scrims */}
        <div
          className="absolute inset-0 bg-gradient-to-t from-surface via-surface/85 to-surface/45"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-surface/95 via-surface/55 to-transparent"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-7xl w-full mx-auto px-5 md:px-12 py-12 md:py-16">
          <div className="max-w-3xl flex flex-col gap-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-[11px] leading-4 uppercase text-primary tracking-[0.18em]">
                Berlin · London · Tur Dunia
              </span>
            </div>

            <h1 className="font-display text-[38px] leading-[42px] md:text-[72px] md:leading-[76px] font-extrabold tracking-[-0.02em] text-on-surface uppercase text-balance">
              {ARTIST_NAME}
            </h1>

            <p className="font-body text-[16px] leading-[26px] text-on-surface max-w-prose text-pretty">
              Techno berbasis hardware yang hipnotis dan alur warehouse peak-time, dirancang untuk
              tata suara festival berskala besar maupun ruang klub larut malam yang intim.
            </p>

            {/* Unboxed Genre Metadata */}
            <div
              className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[12px] tracking-[0.06em] uppercase text-secondary"
              aria-label="Gaya musik"
            >
              {GENRE_FOCUS.map((genre, index) => (
                <span key={genre} className="inline-flex items-center gap-3">
                  {index > 0 && (
                    <span className="text-outline" aria-hidden="true">
                      /
                    </span>
                  )}
                  <span>{genre}</span>
                </span>
              ))}
            </div>

            {/* Primary CTA Row */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#booking"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-[6px] bg-primary text-on-primary font-label text-[13px] font-semibold uppercase tracking-wider transition-colors duration-150 hover:bg-on-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface whitespace-nowrap shrink-0"
              >
                <span>Booking Sekarang</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="#mixes"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-[6px] bg-surface-container-high text-on-surface border border-outline-variant font-label text-[13px] font-semibold uppercase tracking-wider transition-colors duration-150 hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface whitespace-nowrap shrink-0"
              >
                <Play className="w-4 h-4 text-primary fill-primary" aria-hidden="true" />
                <span>Dengarkan Set</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import { ARTIST_NAME } from '../data/epkData';

export function Footer() {
  return (
    <footer className="border-t border-outline-variant bg-surface-container-low">
      <div className="max-w-7xl mx-auto px-5 md:px-12 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="font-mono text-[11px] leading-4 text-on-surface-variant uppercase tracking-[0.06em]">
          © 2026 {ARTIST_NAME} · Substrata Audio
        </p>
        <div className="flex flex-wrap items-center gap-6">
          <a
            href="#mixes"
            className="font-mono text-[11px] leading-4 uppercase text-on-surface-variant hover:text-primary transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            SoundCloud
          </a>
          <a
            href="#gigs"
            className="font-mono text-[11px] leading-4 uppercase text-on-surface-variant hover:text-primary transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Resident Advisor
          </a>
          <a
            href="#about"
            className="font-mono text-[11px] leading-4 uppercase text-on-surface-variant hover:text-primary transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Instagram
          </a>
          <a
            href="#top"
            className="font-mono text-[11px] leading-4 uppercase text-primary hover:text-on-primary-container transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Kembali ke Atas
          </a>
        </div>
      </div>
    </footer>
  );
}

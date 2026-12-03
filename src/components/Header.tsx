import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { ARTIST_NAME } from '../data/epkData';

const NAV_ITEMS = [
  { href: '#about', label: 'Tentang' },
  { href: '#gigs', label: 'Riwayat Panggung' },
  { href: '#mixes', label: 'Live Set' },
  { href: '#press-kit', label: 'Press Kit' },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-surface/95 backdrop-blur-sm border-b border-outline-variant">
      <div className="max-w-7xl mx-auto px-5 md:px-12 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          className="font-headline text-[16px] md:text-[18px] font-semibold tracking-wider text-on-surface hover:text-primary transition-colors duration-150 whitespace-nowrap shrink-0 uppercase focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
        >
          {ARTIST_NAME}
        </a>

        {/* Zone 2: 4 Single-line Navigation Links */}
        <nav aria-label="Navigasi utama" className="hidden md:flex items-center gap-8">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-label text-[13px] font-semibold tracking-[0.5px] text-on-surface-variant hover:text-on-surface hover:underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#booking"
            className="inline-flex items-center justify-center px-4 py-2 rounded-[6px] bg-primary text-on-primary font-label text-[13px] font-semibold uppercase tracking-wider transition-colors duration-150 hover:bg-on-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary whitespace-nowrap shrink-0"
          >
            Booking Sekarang
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-[6px] border border-outline-variant bg-surface-container text-on-surface hover:border-primary hover:text-primary transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Navigasi seluler"
          className="md:hidden border-t border-outline-variant bg-surface-container-low px-5 py-3 flex flex-col gap-1"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="py-2.5 px-2 font-label text-[14px] font-semibold text-on-surface-variant hover:text-primary transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}

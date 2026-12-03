import { useEffect, useState } from 'react';
import { Download, FileText, Printer, X } from 'lucide-react';
import { ARTIST_NAME, BOOKING_CONTACTS, TECHNICAL_RIDER_SPECS } from '../data/epkData';

function triggerTextDownload(filename: string, content: string) {
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

const ARTIST_FILE_SLUG = ARTIST_NAME.replace(/\s+/g, '_');

const PRESS_KIT_MANIFEST = `${ARTIST_NAME.toUpperCase()} — ELECTRONIC PRESS KIT RESMI (2026)
====================================================
Representasi: ${BOOKING_CONTACTS.agency}
Booking Langsung: ${BOOKING_CONTACTS.directEmail}
Pers & Promo: ${BOOKING_CONTACTS.pressEmail}
Basis: Berlin, DE / London, UK
Karakter Suara: Melodic Techno · Peak-Time · Modular Live

BIOGRAFI SINGKAT (60 KATA)
--------------------------
Membagi waktu antara Berlin dan London, ${ARTIST_NAME} memadukan perkusi analog mentah dengan ketegangan melodis berdimensi luas. Dikenal lewat narasi klub berdurasi empat jam dan slot festival 90 menit berenergi tinggi, setiap penampilan menggabungkan empat deck Pioneer CDJ-3000 dengan sintesis modular live. Rilisan di Afterlife, Drumcode, dan Substrata Audio mengantarkannya tampil sebagai headliner di 22 negara.

ISI PAKET PROMOTOR LENGKAP
--------------------------
- 6x Foto Potret Pers Resolusi Tinggi (300 DPI TIFF & WebP)
- Logo Vektor Substrata Audio & ${ARTIST_NAME} (SVG, EPS, PNG)
- Biografi Lengkap (EN / DE / ES / ID)
- Stage Plot & Patch List Pioneer CDJ-3000 + Allen & Heath Xone:96
`;

const RIDER_TEXT = `${ARTIST_NAME.toUpperCase()} — TECHNICAL RIDER & STAGE PLOT (2026)
=================================================
${TECHNICAL_RIDER_SPECS.map(
  (row) => `${row.category.toUpperCase()}: ${row.primary}\n  Catatan: ${row.notes}`,
).join('\n\n')}

KEBUTUHAN SOUNDCHECK
-------------------
Minimal 30 menit line check sebelum pintu dibuka untuk kalibrasi return modular dan pengecekan fase monitor.
Kontak Produksi: ${BOOKING_CONTACTS.directEmail}
`;

export function PressKitSection() {
  const [downloadStatus, setDownloadStatus] = useState<string>('');
  const [riderModalOpen, setRiderModalOpen] = useState(false);

  useEffect(() => {
    if (!riderModalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setRiderModalOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [riderModalOpen]);

  const handleDownloadPressKit = () => {
    const filename = `${ARTIST_FILE_SLUG}_Press_Kit_2026.txt`;
    setDownloadStatus('Menyiapkan Press Kit (Bio EPK & Daftar Aset)...');
    triggerTextDownload(filename, PRESS_KIT_MANIFEST);
    window.setTimeout(() => {
      setDownloadStatus(`Berhasil mengunduh ${filename} — arsip media lengkap 48 MB tersedia melalui ${BOOKING_CONTACTS.agency}.`);
    }, 250);
  };

  const handleOpenRider = () => {
    setRiderModalOpen(true);
    setDownloadStatus('Technical Rider & Stage Plot dibuka untuk ditinjau atau dicetak.');
  };

  const handleDownloadRiderSpec = () => {
    const filename = `${ARTIST_FILE_SLUG}_Technical_Rider_2026.txt`;
    triggerTextDownload(filename, RIDER_TEXT);
    setDownloadStatus(`Berhasil mengunduh ${filename}.`);
  };

  return (
    <section id="press-kit" className="py-16 md:py-20 border-b border-outline-variant">
      <div className="max-w-7xl mx-auto px-5 md:px-12">
        <div className="bg-surface-container border border-outline-variant rounded-[12px] p-6 md:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex flex-col gap-1.5 max-w-2xl">
            <span className="font-mono text-[11px] leading-4 uppercase text-primary tracking-[0.18em]">
              Aset Promotor &amp; Produksi
            </span>
            <h2 className="font-headline text-[24px] leading-[32px] font-bold tracking-[-0.01em] text-on-surface">
              Press Kit &amp; Technical Rider
            </h2>
            <p className="font-body text-[14px] leading-[22px] text-on-surface-variant text-pretty">
              Berisi foto pers resolusi tinggi, paket logo vektor, biografi singkat &amp; lengkap,
              stage plot Pioneer CDJ-3000 + Xone:96, serta spesifikasi routing monitor.
            </p>
            {downloadStatus && (
              <p
                role="status"
                className="font-mono text-[11px] leading-4 text-primary pt-1"
              >
                {downloadStatus}
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <button
              type="button"
              onClick={handleDownloadPressKit}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-[6px] bg-primary text-on-primary font-label text-[13px] font-semibold tracking-[0.5px] transition-colors duration-150 hover:bg-on-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary whitespace-nowrap shrink-0"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              <span>Unduh Press Kit</span>
            </button>

            <button
              type="button"
              onClick={handleOpenRider}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-[6px] bg-surface-container-high text-on-surface border border-outline-variant font-label text-[13px] font-semibold tracking-[0.5px] transition-colors duration-150 hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary whitespace-nowrap shrink-0"
            >
              <FileText className="w-4 h-4 text-primary" aria-hidden="true" />
              <span>Technical Rider (PDF)</span>
            </button>
          </div>
        </div>
      </div>

      {/* Technical Rider & Stage Plot Modal */}
      {riderModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="rider-modal-title"
          className="fixed inset-0 z-50 bg-scrim/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setRiderModalOpen(false);
            }
          }}
        >
          <div className="bg-surface-container border border-outline-variant rounded-[12px] max-w-2xl w-full p-6 md:p-8 flex flex-col gap-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between gap-4 border-b border-outline-variant pb-4">
              <div>
                <span className="font-mono text-[11px] uppercase text-primary tracking-[0.18em]">
                  Spesifikasi Tur 2026
                </span>
                <h3
                  id="rider-modal-title"
                  className="font-headline text-[22px] font-bold text-on-surface mt-1"
                >
                  Stage Plot &amp; Technical Rider
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setRiderModalOpen(false)}
                aria-label="Tutup dialog technical rider"
                className="inline-flex items-center justify-center w-10 h-10 rounded-[6px] border border-outline-variant bg-surface-container-high text-on-surface hover:border-primary hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex flex-col gap-4">
              {TECHNICAL_RIDER_SPECS.map((spec) => (
                <div
                  key={spec.category}
                  className="bg-surface-container-low border border-outline-variant rounded-[8px] p-4 flex flex-col gap-1"
                >
                  <span className="font-mono text-[11px] uppercase text-primary tracking-[0.06em]">
                    {spec.category}
                  </span>
                  <p className="font-title text-[15px] font-semibold text-on-surface">
                    {spec.primary}
                  </p>
                  <p className="font-body text-[13px] leading-5 text-on-surface-variant">
                    {spec.notes}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-end gap-3 border-t border-outline-variant pt-4">
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[6px] bg-surface-container-high border border-outline-variant text-on-surface hover:border-primary hover:text-primary font-label text-[13px] font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <Printer className="w-4 h-4 text-primary" aria-hidden="true" />
                <span>Cetak / Simpan PDF</span>
              </button>
              <button
                type="button"
                onClick={handleDownloadRiderSpec}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[6px] bg-primary text-on-primary hover:bg-on-primary-container font-label text-[13px] font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>Unduh Lembar Spesifikasi</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

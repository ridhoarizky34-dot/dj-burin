import { useEffect, useState } from 'react';
import { Download, FileText, Printer, X } from 'lucide-react';
import { TECHNICAL_RIDER_SPECS } from '../data/epkData';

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

const PRESS_KIT_MANIFEST = `KAI VANCE — OFFICIAL ELECTRONIC PRESS KIT (2026)
====================================================
Representation: Apex Talent Agency
Direct Bookings: bookings@kaivance.audio
Press & Promos: press@kaivance.audio
Base: Berlin, DE / London, UK
Sound: Melodic Techno · Peak-Time · Modular Live

SHORT BIO (60 WORDS)
--------------------
Splitting time between Berlin and London, Kai Vance bridges raw analog percussion with wide-screen melodic tension. Known for extended four-hour club narratives and high-impact 90-minute festival slots, every performance pairs four Pioneer CDJ-3000 decks with live modular synthesis. Releases on Afterlife, Drumcode, and Substrata Audio have earned headlining dates across 22 countries.

INCLUDED IN FULL PROMOTER PACKAGE
---------------------------------
- 6x High-Resolution Press Portraits (300 DPI TIFF & WebP)
- Substrata Audio & Kai Vance Vector Logos (SVG, EPS, PNG)
- Full Biography (EN / DE / ES)
- Pioneer CDJ-3000 + Allen & Heath Xone:96 Stage Plot & Patch List
`;

const RIDER_TEXT = `KAI VANCE — TECHNICAL RIDER & STAGE PLOT (2026)
=================================================
${TECHNICAL_RIDER_SPECS.map(
  (row) => `${row.category.toUpperCase()}: ${row.primary}\n  Notes: ${row.notes}`,
).join('\n\n')}

SOUNDCHECK REQUIREMENT
----------------------
Minimum 30-minute line check prior to doors for modular return calibration and monitor phase check.
Contact Production: bookings@kaivance.audio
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
    setDownloadStatus('Preparing Press Kit (EPK Bio & Asset Manifest)...');
    triggerTextDownload('Kai_Vance_Press_Kit_2026.txt', PRESS_KIT_MANIFEST);
    window.setTimeout(() => {
      setDownloadStatus('Downloaded Kai_Vance_Press_Kit_2026.txt — full 48 MB media archive available via Apex Talent Agency.');
    }, 250);
  };

  const handleOpenRider = () => {
    setRiderModalOpen(true);
    setDownloadStatus('Technical Rider & Stage Plot opened for review or print.');
  };

  const handleDownloadRiderSpec = () => {
    triggerTextDownload('Kai_Vance_Technical_Rider_2026.txt', RIDER_TEXT);
    setDownloadStatus('Downloaded Kai_Vance_Technical_Rider_2026.txt.');
  };

  return (
    <section id="press-kit" className="py-16 md:py-20 border-b border-outline-variant">
      <div className="max-w-7xl mx-auto px-5 md:px-12">
        <div className="bg-surface-container border border-outline-variant rounded-[12px] p-6 md:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex flex-col gap-1.5 max-w-2xl">
            <span className="font-mono text-[11px] leading-4 uppercase text-primary tracking-[0.18em]">
              Promoter &amp; Production Assets
            </span>
            <h2 className="font-headline text-[24px] leading-[32px] font-bold tracking-[-0.01em] text-on-surface">
              Press Kit &amp; Technical Rider
            </h2>
            <p className="font-body text-[14px] leading-[22px] text-on-surface-variant text-pretty">
              Includes high-resolution press photos, vector logo pack, short &amp; full bios,
              Pioneer CDJ-3000 + Xone:96 stage plot, and monitor routing specs.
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
              <span>Download Press Kit</span>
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
                  2026 Touring Specification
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
                aria-label="Close technical rider dialog"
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
                <span>Print / Save PDF</span>
              </button>
              <button
                type="button"
                onClick={handleDownloadRiderSpec}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[6px] bg-primary text-on-primary hover:bg-on-primary-container font-label text-[13px] font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>Download Spec Sheet</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

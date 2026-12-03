import { ABOUT_STATS, ARTIST_NAME } from '../data/epkData';

export function AboutSection() {
  return (
    <section id="about" className="py-16 md:py-20 border-b border-outline-variant">
      <div className="max-w-7xl mx-auto px-5 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 flex flex-col gap-4">
          <span className="font-mono text-[11px] leading-4 uppercase text-primary tracking-[0.18em]">
            Tentang &amp; Pengalaman
          </span>
          <h2 className="font-headline text-[28px] leading-[34px] md:text-[40px] md:leading-[48px] font-bold tracking-[-0.015em] text-on-surface text-balance">
            Dua belas tahun membentuk atmosfer ruang larut malam dan tata suara panggung utama.
          </h2>
          <p className="font-body text-[16px] leading-[26px] text-on-surface-variant max-w-prose text-pretty">
            Membagi waktu antara Berlin dan London, {ARTIST_NAME} memadukan perkusi analog mentah
            dengan ketegangan melodis berdimensi luas. Dikenal lewat narasi klub berdurasi empat jam
            dan slot festival 90 menit berenergi tinggi, setiap penampilan menggabungkan empat deck
            CDJ-3000 dengan sintesis modular live.
          </p>
          <p className="font-body text-[14px] leading-[22px] text-on-surface-variant max-w-prose text-pretty">
            Rilisan di Afterlife, Drumcode, serta label miliknya sendiri, Substrata Audio, rutin
            diputar oleh para selektor terkemuka dan membawanya menjadi headliner di Eropa, Amerika
            Utara, dan Jepang.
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

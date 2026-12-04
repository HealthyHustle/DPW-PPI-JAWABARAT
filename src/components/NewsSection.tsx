import React, { useState } from 'react';
import { ArrowRight, Calendar, ExternalLink, Newspaper } from 'lucide-react';
import { useSiteContent } from '../context/ContentContext';
import { WaveDivider } from './ui/WaveDivider';

export const NewsSection: React.FC = () => {
  const { news } = useSiteContent();
  const [showAllInfo, setShowAllInfo] = useState(false);

  return (
    <section id="berita" className="relative scroll-mt-20 bg-white pt-4">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4 border-t border-goldBorder/60 pt-10">
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
              Publikasi &amp; Berita Terbaru
            </h2>
            <p className="mt-1.5 text-sm text-muted">
              Liputan media dan publikasi resmi delegasi DPW Jawa Barat — klik berita mana saja untuk membuka situs berita asli.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowAllInfo((prev) => !prev)}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-goldBorder bg-creamSoft px-5 py-2 text-xs font-bold text-orangePri transition hover:border-orangePri hover:bg-orangePri hover:text-white sm:text-sm"
          >
            <span>{showAllInfo ? 'Tutup Daftar Sumber' : `Lihat Semua (${news.length} Berita)`}</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        {showAllInfo && (
          <div className="mt-4 rounded-2xl border border-goldBorder bg-creamSoft/70 px-4 py-3 text-xs text-ink sm:text-sm">
            Seluruh {news.length} publikasi media (Suaratime, Serikat Post, Poros Merdeka, dan Lens IDN) tertaut langsung ke halaman berita masing-masing.
          </div>
        )}

        <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-2">
          {news.map((item) => (
            <a
              key={item.id}
              href={item.articleUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Baca "${item.title}" di ${item.source} (${item.date})`}
              className="group flex flex-col overflow-hidden rounded-3xl border border-goldBorder/80 bg-white shadow-card transition duration-300 hover:-translate-y-1 hover:border-orangePri hover:shadow-editorial"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-creamSoft">
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <span className="absolute left-3.5 top-3.5 inline-flex items-center gap-1.5 rounded-full border border-goldBorder bg-white/95 px-3 py-1 text-xs font-extrabold text-orangePri shadow-sm backdrop-blur-sm">
                  <Newspaper className="h-3.5 w-3.5" />
                  <span>{item.source}</span>
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-muted">
                    <span className="inline-flex items-center gap-1.5 text-orangePri">
                      <Calendar className="h-3.5 w-3.5" />
                      <span>Dipublikasikan: {item.date}</span>
                    </span>
                    <span className="rounded-full bg-creamSoft px-2.5 py-0.5 text-[11px] font-bold text-ink">
                      Sumber: {item.source}
                    </span>
                  </div>

                  <h3 className="mt-3 text-base font-extrabold leading-snug text-ink transition group-hover:text-orangePri sm:text-lg">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-muted sm:text-sm">
                    {item.summary}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-goldBorder/50 pt-3.5">
                  <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-orangePri group-hover:underline sm:text-sm">
                    <span>Baca Berita di {item.source}</span>
                    <ExternalLink className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>

      <WaveDivider className="mt-12" />
    </section>
  );
};

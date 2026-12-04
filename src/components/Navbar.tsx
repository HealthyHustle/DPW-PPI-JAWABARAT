import React, { useEffect, useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { useSiteContent } from '../context/ContentContext';

const NAV_ITEMS = [
  { id: 'beranda', label: 'Beranda' },
  { id: 'struktur', label: 'Struktur' },
  { id: 'anggota', label: 'Anggota' },
  { id: 'kegiatan', label: 'Kegiatan' },
  { id: 'program', label: 'Program' },
  { id: 'berita', label: 'Berita' },
  { id: 'kontak', label: 'Kontak' },
];

export const Navbar: React.FC = () => {
  const { organization } = useSiteContent();
  const [activeId, setActiveId] = useState<string>('beranda');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (!sections.length || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        let best: IntersectionObserverEntry | null = null;
        for (const entry of entries) {
          if (entry.isIntersecting) {
            if (!best || entry.intersectionRatio > best.intersectionRatio) {
              best = entry;
            }
          }
        }
        if (best) {
          setActiveId(best.target.id);
        }
      },
      { rootMargin: '-25% 0px -50% 0px', threshold: [0.05, 0.25, 0.5] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-goldBorder/60 bg-cream/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:h-20 sm:px-6 lg:px-8">
        {/* Organization Logo & Name */}
        <a
          href="#beranda"
          className="flex shrink-0 items-center gap-3"
          aria-label="Beranda Pemuda Parlemen Indonesia DPW Jawa Barat"
        >
          <img
            src="./assets/logo/logo-ppi-jabar.png"
            alt="Logo Pemuda Parlemen Indonesia"
            className="h-10 w-10 object-contain sm:h-11 sm:w-11"
            width={44}
            height={44}
          />
          <div className="leading-tight">
            <span className="block text-xs font-extrabold tracking-wide text-ink sm:text-sm">
              Pemuda Parlemen
            </span>
            <span className="block text-[11px] font-bold tracking-wider text-orangePri">
              Indonesia · DPW Jawa Barat
            </span>
          </div>
        </a>

        {/* Desktop Links */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Navigasi utama">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`rounded-full px-3.5 py-2 text-sm font-semibold transition ${
                  isActive
                    ? 'bg-creamSoft text-orangePri'
                    : 'text-ink/80 hover:bg-creamSoft/60 hover:text-orangePri'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Right CTA & Mobile Trigger */}
        <div className="flex items-center gap-2.5">
          <a
            href={organization.certificatePdf.url}
            download={organization.certificatePdf.fileName}
            className="bg-cta-gradient hidden items-center gap-2 rounded-full px-4 py-2.5 text-xs font-bold text-white shadow-pill transition hover:-translate-y-0.5 hover:brightness-105 sm:inline-flex"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Surat Keterangan Aktif</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Tutup menu' : 'Buka menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-goldBorder bg-white text-ink transition hover:border-orangePri hover:text-orangePri lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-goldBorder/60 bg-cream px-4 pb-6 pt-4 shadow-editorial lg:hidden">
          <nav className="flex flex-col gap-1.5" aria-label="Navigasi mobile">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMobileOpen(false)}
                className={`rounded-2xl px-4 py-3 text-sm font-semibold transition ${
                  activeId === item.id
                    ? 'bg-creamSoft text-orangePri'
                    : 'text-ink hover:bg-creamSoft/60'
                }`}
              >
                {item.label}
              </a>
            ))}
            <a
              href={organization.certificatePdf.url}
              download={organization.certificatePdf.fileName}
              onClick={() => setMobileOpen(false)}
              className="bg-cta-gradient mt-3 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-bold text-white shadow-pill"
            >
              <Download className="h-4 w-4" />
              <span>Surat Keterangan Aktif</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};

import React from 'react';
import { Instagram, Mail, Phone, Youtube } from 'lucide-react';
import { useSiteContent } from '../context/ContentContext';
import { SocialPlatform } from '../types';
import { WaveDivider } from './ui/WaveDivider';

const renderFooterSocialIcon = (platform: SocialPlatform) => {
  switch (platform) {
    case 'instagram':
      return <Instagram className="h-4 w-4" />;
    case 'youtube':
      return <Youtube className="h-4 w-4" />;
    case 'tiktok':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
          <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.3 6.3 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.76a4.84 4.84 0 0 1-1.01-.07Z" />
        </svg>
      );
    case 'x':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
  }
};

export const Footer: React.FC = () => {
  const { organization } = useSiteContent();
  const { name, region, contact, socials } = organization;
  const year = new Date().getFullYear();

  return (
    <div className="relative bg-cream">
      <WaveDivider variant="footer" />

      <footer className="bg-footerDark pb-10 pt-8 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 border-b border-white/10 pb-8 md:grid-cols-12">
            {/* Brand */}
            <div className="md:col-span-5">
              <div className="flex items-center gap-3">
                <img
                  src="./assets/logo/logo-ppi-jabar.png"
                  alt="Logo Pemuda Parlemen Indonesia"
                  className="h-11 w-11 object-contain"
                  width={44}
                  height={44}
                />
                <div>
                  <p className="text-sm font-extrabold tracking-wide text-white">
                    {name}
                  </p>
                  <p className="text-xs font-semibold text-orangeSec">{region}</p>
                </div>
              </div>
              <p className="mt-4 max-w-sm text-xs leading-relaxed text-white/70">
                Wadah partisipasi, pengembangan kapasitas, dan kolaborasi generasi muda dalam memahami dinamika demokrasi dan parlemen Indonesia.
              </p>
              <div className="mt-4 flex items-center gap-2.5">
                {socials.map((soc) => (
                  <a
                    key={soc.platform}
                    href={soc.url}
                    aria-label={soc.label}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-amberSoft transition hover:bg-orangePri hover:text-white"
                  >
                    {renderFooterSocialIcon(soc.platform)}
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Nav */}
            <div className="md:col-span-3">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-orangeSec">
                Navigasi
              </h4>
              <ul className="mt-3 space-y-2 text-xs text-white/80">
                <li><a href="#beranda" className="hover:text-orangeSec">Beranda</a></li>
                <li><a href="#struktur" className="hover:text-orangeSec">Struktur Organisasi</a></li>
                <li><a href="#anggota" className="hover:text-orangeSec">Anggota DPW Jawa Barat</a></li>
                <li><a href="#kegiatan" className="hover:text-orangeSec">Dokumentasi &amp; Berita</a></li>
                <li><a href="#program" className="hover:text-orangeSec">Program Strategis</a></li>
                <li><a href="#kolaborasi" className="hover:text-orangeSec">Delegasi &amp; Kolaborasi</a></li>
              </ul>
            </div>

            {/* Contact */}
            <div className="md:col-span-4">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-orangeSec">
                Kontak Sekretariat
              </h4>
              <div className="mt-3 space-y-2.5 text-xs text-white/80">
                <a
                  href={`mailto:${contact.email}`}
                  className="flex items-center gap-2 hover:text-orangeSec"
                >
                  <Mail className="h-4 w-4 shrink-0 text-orangeSec" />
                  <span className="break-all">{contact.email}</span>
                </a>
                <a
                  href={contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2 hover:text-orangeSec"
                >
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-orangeSec" />
                  <div>
                    <p className="font-semibold text-white">{contact.contactPersonName}</p>
                    <p className="text-amberSoft">{contact.contactPersonPhone}</p>
                  </div>
                </a>
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 text-xs text-white/60">
            <p>
              &copy; {year} Pemuda Parlemen Indonesia — DPW Jawa Barat.
            </p>
            <p className="font-semibold text-amberSoft">
              Satu Aspirasi, Satu Kolaborasi, Untuk Indonesia.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

import React from 'react';
import { ArrowDown, Instagram, Mail, Phone, Youtube } from 'lucide-react';
import { useSiteContent } from '../context/ContentContext';
import { SocialPlatform } from '../types';

const renderSocialIcon = (platform: SocialPlatform) => {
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

export const OrganizationInfo: React.FC = () => {
  const { organization } = useSiteContent();
  const { dppTitle, dppShortTagline, contact, socials } = organization;

  return (
    <div className="relative z-10 mx-auto mt-10 max-w-6xl px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 items-center gap-6 rounded-3xl border border-goldBorder/80 bg-white/95 p-6 shadow-editorial backdrop-blur-md md:grid-cols-3 md:divide-x md:divide-goldBorder/60 lg:px-8 lg:py-7">
        {/* 1. DPP Information */}
        <div className="md:pr-6">
          <p className="text-sm font-extrabold leading-snug text-ink">{dppTitle}</p>
          <p className="mt-1 text-xs font-medium text-muted">{dppShortTagline}</p>
        </div>

        {/* 2. Social Media */}
        <div className="flex flex-col items-start md:items-center md:px-6">
          <p className="text-xs font-bold uppercase tracking-wider text-ink">
            Ikuti Kami di Sosial Media
          </p>
          <div className="mt-2.5 flex flex-wrap items-center gap-2.5">
            {socials.map((soc) => (
              <a
                key={soc.platform}
                href={soc.url}
                aria-label={`${soc.label} — ${soc.handle}`}
                title={`${soc.label}: ${soc.handle}`}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-goldBorder bg-creamSoft text-orangePri transition hover:-translate-y-0.5 hover:bg-orangePri hover:text-white"
              >
                {renderSocialIcon(soc.platform)}
              </a>
            ))}
          </div>
        </div>

        {/* 3. Email & Contact Person */}
        <div className="space-y-2 md:pl-6">
          <a
            href={`mailto:${contact.email}`}
            className="flex items-center gap-2.5 text-sm font-semibold text-ink transition hover:text-orangePri"
          >
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-creamSoft text-orangePri">
              <Mail className="h-4 w-4" />
            </span>
            <span className="break-all">{contact.email}</span>
          </a>
          <a
            href={contact.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2.5 text-xs text-muted transition hover:text-orangePri"
          >
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-creamSoft text-orangePri">
              <Phone className="h-4 w-4" />
            </span>
            <div>
              <p className="font-semibold text-ink">{contact.contactPersonName}</p>
              <p className="font-bold text-orangePri">{contact.contactPersonPhone}</p>
            </div>
          </a>
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <div className="mt-6 flex justify-center">
        <a
          href="#struktur"
          aria-label="Gulir ke bagian Struktur Organisasi"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-goldBorder bg-white text-orangePri shadow-sm transition hover:translate-y-0.5 hover:bg-orangePri hover:text-white"
        >
          <ArrowDown className="h-4 w-4" />
        </a>
      </div>
    </div>
  );
};

import React from 'react';
import { ExternalLink } from 'lucide-react';
import { useSiteContent } from '../context/ContentContext';

export const CollaborationSection: React.FC = () => {
  const { partners } = useSiteContent();

  return (
    <div className="mx-auto mt-14 max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="rounded-3xl border border-goldBorder/80 bg-white p-6 text-center shadow-editorial sm:p-8">
        <h3 className="text-lg font-extrabold tracking-wide text-ink sm:text-xl">
          COLLABORATION <span className="text-orangePri">WITH</span>
        </h3>
        <p className="mt-1 text-xs text-muted sm:text-sm">
          Terbuka untuk kolaborasi dan sinergi lintas instansi, perguruan tinggi, organisasi kepemudaan, komunitas, serta media.
        </p>

        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {partners.map((partner) => {
            const cardInner = (
              <div className="flex h-full flex-col items-center justify-center rounded-2xl border border-dashed border-goldBorder bg-cream px-3 py-5 transition hover:border-orangeSec hover:bg-creamSoft/60">
                {partner.logoUrl ? (
                  <img
                    src={partner.logoUrl}
                    alt={partner.name}
                    className="h-12 w-auto object-contain"
                    loading="lazy"
                  />
                ) : (
                  <span className="inline-flex h-12 w-20 items-center justify-center rounded-xl bg-creamSoft text-xs font-extrabold tracking-widest text-orangePri">
                    LOGO
                  </span>
                )}
                <span className="mt-2.5 text-xs font-bold text-ink">
                  {partner.category}
                </span>
                <span className="mt-0.5 text-[11px] text-muted">
                  {partner.name}
                </span>
                {partner.websiteUrl && (
                  <span className="mt-1 inline-flex items-center gap-1 text-[10px] font-bold text-orangePri">
                    <span>Website</span>
                    <ExternalLink className="h-3 w-3" />
                  </span>
                )}
              </div>
            );

            return partner.websiteUrl ? (
              <a
                key={partner.id}
                href={partner.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                {cardInner}
              </a>
            ) : (
              <div key={partner.id}>{cardInner}</div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

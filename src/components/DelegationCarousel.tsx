import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Expand, MapPin } from 'lucide-react';
import { useSiteContent } from '../context/ContentContext';
import { DelegationPhoto } from '../types';
import { StackedCarousel } from './StackedCarousel';
import { ModalDialog } from './ui/ModalDialog';

export const DelegationCarousel: React.FC = () => {
  const { delegation } = useSiteContent();
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxItem, setLightboxItem] = useState<DelegationPhoto | null>(null);

  return (
    <div className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 sm:pt-24 lg:px-8">
      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-5"
        >
          <h2 className="text-2xl font-extrabold leading-tight tracking-tight text-ink sm:text-3xl lg:text-4xl">
            DELEGASI JAWA BARAT
            <span className="mt-1 block text-orangePri">
              DALAM KONFERENSI PEMUDA PARLEMEN INDONESIA
            </span>
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
            Representasi dan keikutsertaan delegasi Jawa Barat dalam rangkaian Konferensi Pemuda Parlemen Indonesia di Gedung DPD/DPR/MPR RI, Senayan.
          </p>
        </motion.div>

        {/* NO FLIP CARD — Pure Photo Carousel + Optional Lightbox */}
        <div className="lg:col-span-7">
          <StackedCarousel
            items={delegation}
            activeIndex={activeIndex}
            onIndexChange={setActiveIndex}
            getKey={(item) => item.id}
            heightClass="h-[310px] sm:h-[340px]"
            cardWidthClass="w-[290px] sm:w-[420px]"
            desktopSpread={185}
            mobileSpread={130}
            ariaLabel="Carousel Foto Delegasi Jawa Barat"
            onActiveClick={(item) => setLightboxItem(item)}
            renderItem={(item, _idx, isActive) => (
              <div
                className={`group relative h-full w-full overflow-hidden rounded-3xl border bg-white transition-shadow ${
                  isActive
                    ? 'border-orangeSec shadow-editorial ring-2 ring-amberSoft/70'
                    : 'border-goldBorder/80 shadow-card'
                }`}
              >
                <img
                  src={item.photo}
                  alt={item.title}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  style={{ objectPosition: item.objectPosition || 'center' }}
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/85 via-ink/45 to-transparent p-4 text-white sm:p-5">
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-amberSoft">
                    <MapPin className="h-3 w-3" />
                    {item.location}
                  </span>
                  <h3 className="mt-0.5 text-sm font-extrabold sm:text-base">
                    {item.title}
                  </h3>
                </div>
                {isActive && (
                  <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold text-ink shadow-sm">
                    <Expand className="h-3.5 w-3.5 text-orangePri" />
                    <span>Perbesar</span>
                  </span>
                )}
              </div>
            )}
          />
        </div>
      </div>

      {/* Lightbox Modal (No Flip) */}
      <ModalDialog
        isOpen={Boolean(lightboxItem)}
        onClose={() => setLightboxItem(null)}
        title={lightboxItem?.title ?? ''}
        subtitle={lightboxItem?.location ?? ''}
        maxWidthClass="max-w-4xl"
      >
        {lightboxItem && (
          <div className="space-y-3">
            <div className="flex justify-center">
              <div className="inline-flex overflow-hidden rounded-2xl border border-goldBorder shadow-card">
                <img
                  src={lightboxItem.photo}
                  alt={lightboxItem.title}
                  className="block max-h-[68vh] w-auto max-w-full"
                />
              </div>
            </div>
            <p className="text-sm text-muted">{lightboxItem.caption}</p>
          </div>
        )}
      </ModalDialog>
    </div>
  );
};

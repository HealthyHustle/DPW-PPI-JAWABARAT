import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Calendar, ChevronLeft, ChevronRight, Images, MapPin } from 'lucide-react';
import { useSiteContent } from '../context/ContentContext';
import { ActivityItem } from '../types';
import { ModalDialog } from './ui/ModalDialog';

export const DocumentationSection: React.FC = () => {
  const { documentation } = useSiteContent();
  const [selectedActivity, setSelectedActivity] = useState<ActivityItem | null>(null);
  const [galleryIndex, setGalleryIndex] = useState(0);

  const featured = documentation[0];
  const secondary = documentation[1] ?? documentation[0];

  const openModal = (item: ActivityItem) => {
    setSelectedActivity(item);
    setGalleryIndex(0);
  };

  return (
    <section id="kegiatan" className="relative scroll-mt-20 bg-white pt-16 pb-12 sm:pt-24 sm:pb-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Editorial Intro Row */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6"
          >
            <h2 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl lg:text-[2.6rem]">
              Dokumentasi Kegiatan
              <span className="mt-1 block text-orangePri">DPW Jawa Barat</span>
            </h2>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-muted sm:text-base">
              Rekam jejak kegiatan, diskusi konstitusi, audiensi kelembagaan, dan forum kolaborasi resmi DPW Pemuda Parlemen Indonesia Jawa Barat.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => featured && openModal(featured)}
                className="bg-cta-gradient inline-flex min-h-[44px] items-center gap-2.5 rounded-full px-6 py-3 text-sm font-bold text-white shadow-pill transition hover:-translate-y-0.5 hover:brightness-105"
              >
                <span>Lihat Semua Dokumentasi</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>

          {/* Tilted Featured Polaroid Stack */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="relative flex items-center justify-center lg:col-span-6 lg:justify-end"
          >
            <div className="relative h-64 w-full max-w-md sm:h-72">
              {secondary && (
                <button
                  type="button"
                  onClick={() => openModal(secondary)}
                  className="absolute right-0 top-4 h-52 w-72 rotate-3 overflow-hidden rounded-2xl border-4 border-white bg-creamSoft shadow-card transition hover:rotate-1 sm:h-56 sm:w-80"
                  aria-label={`Buka galeri ${secondary.title}`}
                >
                  <img
                    src={secondary.cover}
                    alt={secondary.title}
                    className="h-full w-full object-cover"
                    style={{ objectPosition: secondary.objectPosition || 'center' }}
                    loading="lazy"
                  />
                </button>
              )}

              {featured && (
                <button
                  type="button"
                  onClick={() => openModal(featured)}
                  className="absolute left-0 top-0 h-56 w-72 -rotate-2 overflow-hidden rounded-2xl border-4 border-white bg-white shadow-editorial transition hover:rotate-0 sm:h-64 sm:w-80"
                  aria-label={`Buka galeri ${featured.title}`}
                >
                  <img
                    src={featured.cover}
                    alt={featured.title}
                    className="h-full w-full object-cover"
                    style={{ objectPosition: featured.objectPosition || 'center' }}
                    loading="lazy"
                  />
                </button>
              )}
            </div>
          </motion.div>
        </div>

        {/* 3 Event-Pure Activity Cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {documentation.map((item) => (
            <article
              key={item.id}
              onClick={() => openModal(item)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  openModal(item);
                }
              }}
              tabIndex={0}
              role="button"
              className="group flex cursor-pointer flex-col overflow-hidden rounded-3xl border border-goldBorder/80 bg-cream transition duration-300 hover:-translate-y-1 hover:border-orangeSec hover:shadow-editorial"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-creamSoft">
                <img
                  src={item.cover}
                  alt={item.title}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  style={{ objectPosition: item.objectPosition || 'center' }}
                  loading="lazy"
                />
                <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full border border-goldBorder bg-white/95 px-2.5 py-1 text-[11px] font-bold text-ink shadow-sm">
                  <Images className="h-3.5 w-3.5 text-orangePri" />
                  <span>{item.gallery.length} Foto</span>
                </span>
              </div>
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-orangePri">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" />
                      {item.date}
                    </span>
                    <span className="inline-flex items-center gap-1 text-muted">
                      <MapPin className="h-3.5 w-3.5 text-orangeSec" />
                      {item.location}
                    </span>
                  </div>
                  <h3 className="mt-2.5 text-base font-extrabold leading-snug text-ink group-hover:text-orangePri sm:text-lg">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-muted sm:text-sm">
                    {item.summary}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-orangePri">
                  <span>Lihat Galeri Kegiatan ({item.gallery.length} Foto)</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Activity Detail & Gallery Modal — Tight Zero-Whitespace Photo Frame */}
      <ModalDialog
        isOpen={Boolean(selectedActivity)}
        onClose={() => setSelectedActivity(null)}
        title={selectedActivity?.title ?? ''}
        subtitle={
          selectedActivity
            ? `${selectedActivity.date} · ${selectedActivity.location}`
            : ''
        }
        maxWidthClass="max-w-4xl"
      >
        {selectedActivity && (
          <div className="space-y-4">
            <div className="flex justify-center">
              <div className="relative inline-flex overflow-hidden rounded-2xl border border-goldBorder shadow-card">
                <img
                  src={selectedActivity.gallery[galleryIndex]}
                  alt={`${selectedActivity.title} foto ${galleryIndex + 1}`}
                  className="block max-h-[65vh] w-auto max-w-full"
                />
                {selectedActivity.gallery.length > 1 && (
                  <div className="pointer-events-none absolute inset-x-3 top-1/2 flex -translate-y-1/2 justify-between">
                    <button
                      type="button"
                      onClick={() =>
                        setGalleryIndex(
                          (prev) =>
                            (prev - 1 + selectedActivity.gallery.length) %
                            selectedActivity.gallery.length
                        )
                      }
                      aria-label="Foto sebelumnya"
                      className="pointer-events-auto inline-flex h-10 w-10 items-center justify-center rounded-full bg-ink/85 text-white shadow transition hover:bg-orangePri"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setGalleryIndex(
                          (prev) => (prev + 1) % selectedActivity.gallery.length
                        )
                      }
                      aria-label="Foto berikutnya"
                      className="pointer-events-auto inline-flex h-10 w-10 items-center justify-center rounded-full bg-ink/85 text-white shadow transition hover:bg-orangePri"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </div>
                )}
              </div>
            </div>

            <p className="text-sm leading-relaxed text-ink/90">
              {selectedActivity.description}
            </p>

            {selectedActivity.gallery.length > 1 && (
              <div className="flex gap-2.5 overflow-x-auto pb-1">
                {selectedActivity.gallery.map((src, idx) => (
                  <button
                    key={src + idx}
                    type="button"
                    onClick={() => setGalleryIndex(idx)}
                    className={`h-14 w-24 shrink-0 overflow-hidden rounded-xl border-2 transition ${
                      idx === galleryIndex
                        ? 'border-orangePri'
                        : 'border-transparent opacity-65 hover:opacity-100'
                    }`}
                    aria-label={`Pilih foto ${idx + 1}`}
                  >
                    <img src={src} alt="" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </ModalDialog>
    </section>
  );
};

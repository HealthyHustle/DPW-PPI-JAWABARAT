import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Info, RotateCcw, Building2, Briefcase } from 'lucide-react';
import { useSiteContent } from '../context/ContentContext';
import { StructureCategory, StructureMember } from '../types';
import { StackedCarousel } from './StackedCarousel';
import { FlipCard } from './FlipCard';
import { WaveDivider } from './ui/WaveDivider';

type FilterTab = 'Semua' | StructureCategory;

const FILTER_TABS: FilterTab[] = ['Semua', 'Dewan Pembina', 'Dewan Pengurus Pusat'];

export const OrganizationCarousel: React.FC = () => {
  const { structure } = useSiteContent();
  const [filter, setFilter] = useState<FilterTab>('Semua');
  const [activeIndex, setActiveIndex] = useState(0);
  const [flippedId, setFlippedId] = useState<string | null>(null);

  const visibleMembers = useMemo(() => {
    if (filter === 'Semua') return structure;
    return structure.filter((m) => m.category === filter);
  }, [filter, structure]);

  const handleFilterChange = (tab: FilterTab) => {
    setFilter(tab);
    setActiveIndex(0);
    setFlippedId(null);
  };

  const handleSlideChange = (nextIdx: number) => {
    setActiveIndex(nextIdx);
    setFlippedId(null);
  };

  const toggleFlip = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setFlippedId((prev) => (prev === id ? null : id));
  };

  const renderCard = (member: StructureMember, _idx: number, isActive: boolean) => {
    const isFlipped = flippedId === member.id && isActive;

    const frontFace = (
      <div
        className={`flex h-full w-full flex-col justify-between rounded-3xl border bg-cream p-5 transition-shadow ${
          isActive
            ? 'border-orangeSec shadow-editorial ring-2 ring-amberSoft/70'
            : 'border-goldBorder/80 shadow-card'
        }`}
      >
        {/* Top Row: Category Badge + "i" Info Flip Button */}
        <div className="flex items-center justify-between gap-2">
          <span className="rounded-full bg-creamSoft px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-orangePri">
            {member.category}
          </span>

          <button
            type="button"
            onPointerDown={(e) => e.stopPropagation()}
            onClick={(e) => toggleFlip(e, member.id)}
            aria-label={`Lihat detail ${member.name}`}
            title="Informasi detail"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-goldBorder bg-white text-orangePri shadow-sm transition hover:border-orangePri hover:bg-orangePri hover:text-white"
          >
            <Info className="h-4 w-4" />
          </button>
        </div>

        {/* Center Portrait */}
        <div className="my-3 flex flex-col items-center text-center">
          <div className="h-36 w-36 overflow-hidden rounded-full border-4 border-amberSoft bg-creamSoft shadow-sm sm:h-40 sm:w-40">
            <img
              src={member.photo}
              alt={member.name}
              className="h-full w-full object-cover object-top"
            />
          </div>
          <h3 className="mt-4 text-lg font-extrabold leading-snug text-ink sm:text-xl">
            {member.name}
          </h3>
          <p className="mt-1 text-sm font-bold text-orangePri">{member.position}</p>
        </div>

        {/* Bottom Organization Pill */}
        <div className="flex items-center justify-center gap-2 rounded-2xl border border-goldBorder/70 bg-white px-3.5 py-2.5 text-center">
          <Building2 className="h-4 w-4 shrink-0 text-orangeSec" />
          <span className="text-xs font-semibold text-muted">{member.organization}</span>
        </div>
      </div>
    );

    const backFace = (
      <div
        className={`flex h-full w-full flex-col justify-between rounded-3xl border bg-white p-6 ${
          isActive
            ? 'border-orangeSec shadow-editorial ring-2 ring-amberSoft/70'
            : 'border-goldBorder shadow-card'
        }`}
      >
        <div>
          <div className="flex items-start justify-between gap-3 border-b border-goldBorder/60 pb-3.5">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-orangePri">
                {member.category}
              </span>
              <h3 className="mt-0.5 text-base font-extrabold text-ink sm:text-lg">
                {member.name}
              </h3>
              <p className="flex items-center gap-1.5 text-xs font-semibold text-muted">
                <Briefcase className="h-3.5 w-3.5 text-orangeSec" />
                <span>{member.position}</span>
              </p>
            </div>
            <button
              type="button"
              onPointerDown={(e) => e.stopPropagation()}
              onClick={(e) => toggleFlip(e, member.id)}
              aria-label={`Kembali ke tampilan depan ${member.name}`}
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-goldBorder bg-creamSoft text-ink transition hover:border-orangePri hover:bg-orangePri hover:text-white"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
          </div>

          <p className="mt-4 text-xs leading-relaxed text-ink/85 sm:text-sm">
            {member.detailDescription}
          </p>

          <ul className="mt-4 space-y-2">
            {member.mandatePoints.map((pt, i) => (
              <li
                key={i}
                className="flex items-start gap-2 rounded-xl bg-creamSoft/60 px-3 py-2 text-xs text-ink"
              >
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-orangePri" />
                <span>{pt}</span>
              </li>
            ))}
          </ul>
        </div>

        <button
          type="button"
          onPointerDown={(e) => e.stopPropagation()}
          onClick={(e) => toggleFlip(e, member.id)}
          className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-full border border-goldBorder bg-creamSoft py-2.5 text-xs font-bold text-ink transition hover:border-orangePri hover:bg-orangePri hover:text-white"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Kembali ke Profil Depan</span>
        </button>
      </div>
    );

    return <FlipCard isFlipped={isFlipped} front={frontFace} back={backFace} />;
  };

  return (
    <section id="struktur" className="relative scroll-mt-20 bg-white pt-16 sm:pt-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-2xl text-center"
        >
          <h2 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl lg:text-[2.6rem]">
            Struktur Organisasi
            <span className="mt-1 block text-orangePri">Pemuda Parlemen Indonesia</span>
          </h2>
          <p className="mt-3 text-sm text-muted sm:text-base">
            Mengenal lebih dekat jajaran Dewan Pembina dan Dewan Pengurus Pusat yang membimbing gerak organisasi.
          </p>

          {/* Category Filter Pills */}
          <div
            className="mt-6 inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-goldBorder/80 bg-creamSoft/70 p-1.5"
            role="tablist"
            aria-label="Filter kategori struktur organisasi"
          >
            {FILTER_TABS.map((tab) => {
              const active = filter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleFilterChange(tab)}
                  className={`rounded-full px-4 py-2 text-xs font-bold transition sm:text-sm ${
                    active
                      ? 'bg-cta-gradient text-white shadow-pill'
                      : 'text-ink/80 hover:bg-white hover:text-orangePri'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </motion.div>

        <div className="mt-8">
          <StackedCarousel
            items={visibleMembers}
            activeIndex={activeIndex}
            onIndexChange={handleSlideChange}
            getKey={(m) => m.id}
            renderItem={renderCard}
            heightClass="h-[440px] sm:h-[470px]"
            cardWidthClass="w-[285px] sm:w-[345px] md:w-[370px]"
            ariaLabel="Carousel Struktur Organisasi"
          />
        </div>
      </div>

      <WaveDivider className="mt-8" />
    </section>
  );
};

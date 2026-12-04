import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  BookOpen,
  Calendar,
  Compass,
  Handshake,
  Landmark,
  MapPin,
  Megaphone,
  MessageSquare,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Users,
} from 'lucide-react';
import { useSiteContent } from '../context/ContentContext';
import { ProgramIconKey, ProgramItem, RoadmapMilestone } from '../types';
import { GedungSateArtwork } from './ui/GedungSateArtwork';
import { ModalDialog } from './ui/ModalDialog';
import { WaveDivider } from './ui/WaveDivider';

type ProgramTab = 'roadmap' | 'short' | 'long';

const renderProgramIcon = (icon: ProgramIconKey) => {
  const cls = 'h-5 w-5';
  switch (icon) {
    case 'users':
      return <Users className={cls} />;
    case 'shield':
      return <ShieldCheck className={cls} />;
    case 'book':
      return <BookOpen className={cls} />;
    case 'megaphone':
      return <Megaphone className={cls} />;
    case 'message':
      return <MessageSquare className={cls} />;
    case 'landmark':
      return <Landmark className={cls} />;
    case 'handshake':
      return <Handshake className={cls} />;
    case 'compass':
      return <Compass className={cls} />;
    case 'sparkles':
      return <Sparkles className={cls} />;
  }
};

export const RoadmapSection: React.FC = () => {
  const { roadmapMilestones, shortTermPrograms, longTermPrograms } =
    useSiteContent();
  const [activeTab, setActiveTab] = useState<ProgramTab>('roadmap');
  const [selectedMilestone, setSelectedMilestone] = useState<RoadmapMilestone>(
    roadmapMilestones[0]
  );

  useEffect(() => {
    setSelectedMilestone((prev) => {
      const updated = roadmapMilestones.find((m) => m.id === prev?.id);
      return updated ?? roadmapMilestones[0];
    });
  }, [roadmapMilestones]);
  const [modalProgram, setModalProgram] = useState<{
    title: string;
    subtitle: string;
    description: string;
    period: string;
    target: string;
    output: string;
    status: string;
    extraLabel: string;
    extraValue: string;
  } | null>(null);

  const openMilestoneModal = (m: RoadmapMilestone) => {
    setModalProgram({
      title: m.programName,
      subtitle: `${m.period} · ${m.status}`,
      description: m.description,
      period: m.period,
      target: m.target,
      output: m.output,
      status: m.status,
      extraLabel: 'Dampak yang Diharapkan',
      extraValue: m.expectedImpact,
    });
  };

  const openProgramCardModal = (p: ProgramItem) => {
    setModalProgram({
      title: p.name,
      subtitle: `${p.period} · ${p.status}`,
      description: p.description,
      period: p.period,
      target: p.targetOutput,
      output: p.targetOutput,
      status: p.status,
      extraLabel: 'Tujuan Program',
      extraValue: p.objectives,
    });
  };

  const activeList = activeTab === 'short' ? shortTermPrograms : longTermPrograms;

  return (
    <section
      id="program"
      className="relative scroll-mt-20 overflow-hidden bg-gradient-to-b from-cream via-creamSoft/50 to-cream pt-16 sm:pt-24"
    >
      {/* Subtle Gedung Sate Watermark (Matching Reference Panel 5) */}
      <GedungSateArtwork
        className="absolute -right-24 top-10 hidden w-[520px] lg:block"
        opacityClass="opacity-25"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl"
        >
          <h2 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl lg:text-[2.65rem]">
            Program Strategis
            <span className="mt-1 block text-orangePri">Untuk Masa Depan</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
            Rancangan arah gerak strategis untuk membangun kapasitas pemuda Jawa Barat dan memperkuat partisipasi dalam ruang demokrasi.
          </p>

          {/* Three Category Buttons */}
          <div
            className="mt-6 flex flex-wrap gap-2.5"
            role="tablist"
            aria-label="Kategori Program Strategis"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'roadmap'}
              onClick={() => setActiveTab('roadmap')}
              className={`inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold transition sm:text-sm ${
                activeTab === 'roadmap'
                  ? 'bg-cta-gradient text-white shadow-pill'
                  : 'border border-goldBorder bg-white text-ink hover:border-orangePri hover:text-orangePri'
              }`}
            >
              <Compass className="h-4 w-4" />
              <span>Roadmap</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'short'}
              onClick={() => setActiveTab('short')}
              className={`inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold transition sm:text-sm ${
                activeTab === 'short'
                  ? 'bg-cta-gradient text-white shadow-pill'
                  : 'border border-goldBorder bg-white text-ink hover:border-orangePri hover:text-orangePri'
              }`}
            >
              <Calendar className="h-4 w-4" />
              <span>Program Jangka Pendek</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'long'}
              onClick={() => setActiveTab('long')}
              className={`inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold transition sm:text-sm ${
                activeTab === 'long'
                  ? 'bg-cta-gradient text-white shadow-pill'
                  : 'border border-goldBorder bg-white text-ink hover:border-orangePri hover:text-orangePri'
              }`}
            >
              <TrendingUp className="h-4 w-4" />
              <span>Program Jangka Panjang</span>
            </button>
          </div>
        </motion.div>

        {/* VIEW 1 — DYNAMIC WINDING ROADMAP TIMELINE */}
        {activeTab === 'roadmap' ? (
          <motion.div
            key="roadmap-view"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="mt-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12"
          >
            {/* Left/Center Winding Road Visual Timeline */}
            <div className="relative lg:col-span-7">
              {/* Desktop Winding S-Curve Road Canvas */}
              <div className="relative hidden min-h-[380px] rounded-3xl border border-goldBorder/70 bg-white/70 p-6 shadow-card backdrop-blur-sm md:block">
                <svg
                  viewBox="0 0 680 340"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-full w-full"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="roadAmber" x1="0%" y1="100%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#7C6E60" />
                      <stop offset="55%" stopColor="#9C8B7A" />
                      <stop offset="100%" stopColor="#FFB52E" />
                    </linearGradient>
                  </defs>
                  {/* Winding Road Path */}
                  <path
                    d="M65,310 C110,210 380,275 340,175 C300,85 520,130 585,45"
                    stroke="url(#roadAmber)"
                    strokeWidth="44"
                    strokeLinecap="round"
                    opacity="0.22"
                  />
                  <path
                    d="M65,310 C110,210 380,275 340,175 C300,85 520,130 585,45"
                    stroke="#FF8A00"
                    strokeWidth="4"
                    strokeDasharray="10 10"
                    strokeLinecap="round"
                  />
                </svg>

                {/* Milestone Pins positioned along the winding curve */}
                {roadmapMilestones.map((m, idx) => {
                  const posClasses = [
                    'left-6 bottom-6',
                    'left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2',
                    'right-6 top-6',
                  ][idx] || 'left-6 top-6';
                  const isSel = selectedMilestone.id === m.id;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setSelectedMilestone(m)}
                      className={`absolute ${posClasses} flex max-w-[235px] items-start gap-2.5 rounded-2xl border p-3 text-left transition duration-300 ${
                        isSel
                          ? 'z-20 scale-105 border-orangePri bg-white shadow-editorial ring-2 ring-amberSoft'
                          : 'z-10 border-goldBorder bg-cream/95 shadow-card hover:border-orangeSec'
                      }`}
                    >
                      <span
                        className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                          isSel
                            ? 'bg-cta-gradient text-white'
                            : 'bg-creamSoft text-orangePri'
                        }`}
                      >
                        <MapPin className="h-4 w-4" />
                      </span>
                      <div>
                        <span className="block text-[11px] font-extrabold text-orangePri">
                          {m.period}
                        </span>
                        <span className="block text-xs font-bold leading-snug text-ink">
                          {m.programName}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Mobile Vertical Timeline */}
              <div className="relative space-y-4 pl-7 md:hidden">
                <span
                  className="absolute bottom-4 left-3 top-4 w-0.5 bg-gradient-to-b from-orangePri via-orangeSec to-amberSoft"
                  aria-hidden="true"
                />
                {roadmapMilestones.map((m) => {
                  const isSel = selectedMilestone.id === m.id;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setSelectedMilestone(m)}
                      className={`relative block w-full rounded-2xl border p-4 text-left transition ${
                        isSel
                          ? 'border-orangePri bg-white shadow-editorial'
                          : 'border-goldBorder bg-white/85 shadow-sm'
                      }`}
                    >
                      <span
                        className={`absolute -left-[22px] top-5 h-3.5 w-3.5 rounded-full border-2 border-white ${
                          isSel ? 'bg-orangePri' : 'bg-orangeSec'
                        }`}
                        aria-hidden="true"
                      />
                      <span className="text-[11px] font-extrabold uppercase tracking-wider text-orangePri">
                        {m.period} · {m.status}
                      </span>
                      <h3 className="mt-1 text-sm font-extrabold text-ink">
                        {m.programName}
                      </h3>
                      <p className="mt-1 text-xs text-muted">{m.description}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Featured Roadmap Card (Matching Panel 5 "Roadmap Program" card) */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-goldBorder bg-white p-6 shadow-editorial sm:p-8">
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-creamSoft px-3 py-1 text-xs font-extrabold text-orangePri">
                    {selectedMilestone.period}
                  </span>
                  <span className="rounded-full border border-goldBorder px-3 py-1 text-[11px] font-bold text-muted">
                    {selectedMilestone.status}
                  </span>
                </div>

                <h3 className="mt-4 text-xl font-extrabold text-ink sm:text-2xl">
                  {selectedMilestone.programName}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {selectedMilestone.description}
                </p>

                <div className="mt-5 space-y-2.5 rounded-2xl bg-creamSoft/60 p-4 text-xs sm:text-sm">
                  <div>
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-orangePri">
                      Target
                    </span>
                    <span className="font-semibold text-ink">
                      {selectedMilestone.target}
                    </span>
                  </div>
                  <div>
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-orangePri">
                      Output Program
                    </span>
                    <span className="font-semibold text-ink">
                      {selectedMilestone.output}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => openMilestoneModal(selectedMilestone)}
                  className="bg-cta-gradient mt-6 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-bold text-white shadow-pill transition hover:-translate-y-0.5 hover:brightness-105"
                >
                  <span>Lihat Detail Program</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.div>
        ) : (
          /* VIEW 2 & 3 — KARTU PROGRAM (JANGKA PENDEK / JANGKA PANJANG) */
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.38 }}
            className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3"
          >
            {activeList.map((prog) => (
              <article
                key={prog.id}
                className="flex flex-col justify-between rounded-3xl border border-goldBorder bg-white p-6 shadow-card transition duration-300 hover:-translate-y-1 hover:border-orangeSec hover:shadow-editorial"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-warm-gradient text-ink">
                      {renderProgramIcon(prog.icon)}
                    </span>
                    <span className="rounded-full bg-creamSoft px-3 py-1 text-[11px] font-bold text-orangePri">
                      {prog.period}
                    </span>
                  </div>

                  <h3 className="mt-4 text-lg font-extrabold leading-snug text-ink">
                    {prog.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {prog.description}
                  </p>

                  <div className="mt-4 rounded-2xl border border-goldBorder/60 bg-cream px-3.5 py-2.5 text-xs">
                    <span className="block font-bold text-orangePri">
                      Target / Output
                    </span>
                    <span className="mt-0.5 block font-medium text-ink">
                      {prog.targetOutput}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => openProgramCardModal(prog)}
                  className="bg-cta-gradient mt-5 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold text-white shadow-pill transition hover:brightness-105 sm:text-sm"
                >
                  <span>Lihat Detail Program</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </article>
            ))}
          </motion.div>
        )}

      </div>

      <WaveDivider className="mt-10" />

      {/* Program Detail Modal */}
      <ModalDialog
        isOpen={Boolean(modalProgram)}
        onClose={() => setModalProgram(null)}
        title={modalProgram?.title ?? ''}
        subtitle={modalProgram?.subtitle ?? ''}
        maxWidthClass="max-w-2xl"
      >
        {modalProgram && (
          <div className="space-y-4">
            <p className="text-sm leading-relaxed text-ink/90">
              {modalProgram.description}
            </p>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-goldBorder bg-creamSoft/60 p-3.5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-orangePri">
                  Periode
                </span>
                <p className="mt-1 text-sm font-semibold text-ink">
                  {modalProgram.period}
                </p>
              </div>
              <div className="rounded-2xl border border-goldBorder bg-creamSoft/60 p-3.5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-orangePri">
                  Status Program
                </span>
                <p className="mt-1 text-sm font-semibold text-ink">
                  {modalProgram.status}
                </p>
              </div>
              <div className="rounded-2xl border border-goldBorder bg-creamSoft/60 p-3.5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-orangePri">
                  Target / Output
                </span>
                <p className="mt-1 text-sm font-semibold text-ink">
                  {modalProgram.output}
                </p>
              </div>
              <div className="rounded-2xl border border-goldBorder bg-creamSoft/60 p-3.5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-orangePri">
                  {modalProgram.extraLabel}
                </span>
                <p className="mt-1 text-sm font-semibold text-ink">
                  {modalProgram.extraValue}
                </p>
              </div>
            </div>
          </div>
        )}
      </ModalDialog>
    </section>
  );
};

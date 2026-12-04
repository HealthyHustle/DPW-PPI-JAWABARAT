import React from 'react';
import { motion } from 'framer-motion';
import { Download } from 'lucide-react';
import { useSiteContent } from '../context/ContentContext';
import { GedungSateArtwork } from './ui/GedungSateArtwork';
import { WaveDivider } from './ui/WaveDivider';
import { VideoSection } from './VideoSection';
import { OrganizationInfo } from './OrganizationInfo';

export const HeroSection: React.FC = () => {
  const { organization } = useSiteContent();
  const { region, heroDescription, dppTitle, dppSummary, certificatePdf } =
    organization;

  return (
    <section
      id="beranda"
      className="bg-hero-wash relative overflow-hidden pt-10 sm:pt-14 lg:pt-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: Organizational Identity, DPP Note & Download CTA */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            className="relative z-10 lg:col-span-6"
          >
            <h1 className="text-4xl font-extrabold leading-[1.06] tracking-tight text-ink sm:text-5xl lg:text-[3.65rem]">
              PEMUDA
              <span className="block">PARLEMEN</span>
              <span className="block text-orangePri">INDONESIA</span>
            </h1>

            <p className="mt-4 text-base font-extrabold tracking-wide text-ink sm:text-lg">
              {region}
            </p>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
              {heroDescription}
            </p>

            {/* Clear but non-dominant DPP Information */}
            <div className="mt-5 max-w-xl rounded-2xl border border-goldBorder/80 bg-white/80 px-4 py-3 backdrop-blur-sm">
              <p className="text-xs font-bold uppercase tracking-wider text-orangePri">
                {dppTitle}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-muted sm:text-sm">
                {dppSummary}
              </p>
            </div>

            {/* Primary Pill Download CTA */}
            <div className="mt-7">
              <a
                href={certificatePdf.url}
                download={certificatePdf.fileName}
                className="bg-cta-gradient group inline-flex items-center gap-3.5 rounded-full px-6 py-3.5 text-left text-white shadow-pill transition duration-300 hover:-translate-y-0.5 hover:brightness-105"
              >
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/20">
                  <Download className="h-5 w-5 transition-transform group-hover:translate-y-0.5" />
                </span>
                <span className="leading-tight">
                  <span className="block text-xs font-extrabold tracking-wider sm:text-sm">
                    {certificatePdf.label}
                  </span>
                  <span className="block text-[11px] font-semibold text-creamSoft">
                    {certificatePdf.sublabel}
                  </span>
                </span>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Real Gedung Sate Photo + Golden Halo + Overlapping 16:9 Video Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: 'easeOut' }}
            className="relative lg:col-span-6"
          >
            <div className="relative mx-auto flex max-w-xl flex-col items-center lg:items-end">
              <GedungSateArtwork className="w-full max-w-[580px]" />
              <div className="relative z-20 -mt-14 w-full sm:-mt-20">
                <VideoSection />
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Hero Info Bar + Wave */}
      <OrganizationInfo />
      <WaveDivider className="mt-4" />
    </section>
  );
};

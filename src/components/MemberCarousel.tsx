import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useSiteContent } from '../context/ContentContext';
import { StackedCarousel } from './StackedCarousel';
import { MemberCard } from './MemberCard';
import { WaveDivider } from './ui/WaveDivider';

export const MemberCarousel: React.FC = () => {
  const { members } = useSiteContent();
  const [activeIndex, setActiveIndex] = useState(0);
  const [flippedId, setFlippedId] = useState<string | null>(null);

  const handleSlideChange = (nextIdx: number) => {
    setActiveIndex(nextIdx);
    setFlippedId(null);
  };

  return (
    <section
      id="anggota"
      className="relative scroll-mt-20 bg-gradient-to-b from-cream via-creamSoft/60 to-cream pt-16 sm:pt-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-2xl text-center"
        >
          <h2 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl lg:text-[2.6rem]">
            Anggota Kami
            <span className="mt-1 block text-orangePri">DPW Jawa Barat</span>
          </h2>
          <p className="mt-3 text-sm text-muted sm:text-base">
            Bersama dalam semangat, satu tujuan untuk Indonesia. Tekan ikon informasi pada kartu untuk melihat detail anggota.
          </p>
        </motion.div>

        <div className="mt-8">
          <StackedCarousel
            items={members}
            activeIndex={activeIndex}
            onIndexChange={handleSlideChange}
            getKey={(m) => m.id}
            heightClass="h-[465px] sm:h-[495px]"
            cardWidthClass="w-[290px] sm:w-[350px] md:w-[375px]"
            ariaLabel="Carousel Anggota DPW Jawa Barat"
            renderItem={(member, _idx, isActive) => (
              <MemberCard
                member={member}
                isActive={isActive}
                isFlipped={flippedId === member.id && isActive}
                onToggleFlip={(e) => {
                  e.stopPropagation();
                  setFlippedId((prev) => (prev === member.id ? null : member.id));
                }}
              />
            )}
          />
        </div>
      </div>

      <WaveDivider className="mt-8" />
    </section>
  );
};

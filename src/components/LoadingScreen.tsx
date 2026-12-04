import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface LoadingScreenProps {
  onFinished?: () => void;
}

const STATUS_STEPS = [
  { at: 0, text: 'Memuat identitas Pemuda Parlemen Indonesia...' },
  { at: 40, text: 'Menyiapkan video profil & dokumentasi...' },
  { at: 80, text: 'Menyelaraskan portal kolaborasi DPW Jawa Barat...' },
  { at: 100, text: 'Selamat Datang!' },
];

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ onFinished }) => {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(12);

  useEffect(() => {
    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reducedMotion) {
      setProgress(100);
      setVisible(false);
      onFinished?.();
      return;
    }

    const t1 = window.setTimeout(() => setProgress(48), 220);
    const t2 = window.setTimeout(() => setProgress(84), 560);
    const t3 = window.setTimeout(() => setProgress(100), 880);
    const t4 = window.setTimeout(() => {
      setVisible(false);
      onFinished?.();
    }, 1180);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.clearTimeout(t4);
    };
  }, [onFinished]);

  const currentStatus =
    [...STATUS_STEPS].reverse().find((s) => progress >= s.at)?.text ??
    STATUS_STEPS[0].text;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          id="site-loading-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.42, ease: 'easeInOut' } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-cream px-6 text-center"
          role="status"
          aria-live="polite"
          aria-label="Memuat website Pemuda Parlemen Indonesia DPW Jawa Barat"
        >
          {/* Ambient warm glow */}
          <div
            className="pointer-events-none absolute h-80 w-80 rounded-full bg-amberSoft/45 blur-3xl"
            aria-hidden="true"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="relative z-10 flex w-full max-w-sm flex-col items-center"
          >
            <div className="relative flex h-24 w-24 items-center justify-center rounded-full border border-goldBorder bg-white p-3 shadow-editorial sm:h-28 sm:w-28">
              <img
                src="./assets/logo/logo-ppi-jabar.png"
                alt="Logo Pemuda Parlemen Indonesia DPW Jawa Barat"
                className="h-full w-full object-contain"
              />
            </div>

            <h2 className="mt-5 text-lg font-extrabold tracking-wide text-ink sm:text-xl">
              PEMUDA PARLEMEN{' '}
              <span className="text-orangePri">INDONESIA</span>
            </h2>
            <p className="mt-1 text-xs font-bold tracking-widest text-muted uppercase">
              Dewan Pengurus Wilayah Jawa Barat
            </p>

            {/* Progress Bar */}
            <div className="mt-7 w-full overflow-hidden rounded-full border border-goldBorder bg-creamSoft p-1 shadow-inner">
              <div
                className="bg-cta-gradient h-2 rounded-full transition-all duration-300 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>

            {/* Live Loading Status */}
            <div className="mt-3 flex w-full items-center justify-between text-xs font-semibold">
              <span className="text-muted">{currentStatus}</span>
              <span className="tabular-nums font-extrabold text-orangePri">
                {progress}%
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

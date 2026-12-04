import React, { useEffect, useRef, useState } from 'react';
import { Film, Play } from 'lucide-react';
import { useSiteContent } from '../context/ContentContext';
import { ModalDialog } from './ui/ModalDialog';

export const VideoSection: React.FC = () => {
  const { organization } = useSiteContent();
  const [isOpen, setIsOpen] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const { video } = organization;

  const hasYouTube = Boolean(video.youtubeEmbedUrl.trim());
  const hasLocalVideo = Boolean(video.localVideoSrc.trim());

  useEffect(() => {
    if (!isOpen && videoRef.current) {
      videoRef.current.pause();
    }
  }, [isOpen]);

  return (
    <>
      <div className="relative z-10 w-full max-w-md rounded-3xl border border-goldBorder/90 bg-white p-2.5 shadow-editorial sm:ml-auto">
        <div className="group relative aspect-video w-full overflow-hidden rounded-2xl bg-creamSoft">
          <img
            src={video.poster}
            alt={video.title}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-ink/25 p-4 transition group-hover:bg-ink/35">
            <button
              type="button"
              onClick={() => setIsOpen(true)}
              aria-label="Putar video profil organisasi"
              className="flex h-16 w-16 items-center justify-center rounded-full bg-white/95 text-orangePri shadow-editorial transition duration-300 group-hover:scale-110 group-hover:bg-orangePri group-hover:text-white"
            >
              <Play className="ml-1 h-7 w-7 fill-current" />
            </button>
            <span className="mt-3 rounded-full border border-goldBorder bg-white/95 px-3.5 py-1 text-[11px] font-bold text-ink shadow-sm">
              Putar Video Profil Organisasi
            </span>
          </div>
        </div>
      </div>

      <ModalDialog
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title={video.title}
        subtitle="Video Profil Organisasi"
        maxWidthClass="max-w-4xl"
      >
        {hasYouTube ? (
          <div className="aspect-video w-full overflow-hidden rounded-2xl border border-goldBorder bg-ink">
            <iframe
              src={video.youtubeEmbedUrl}
              title={video.title}
              className="h-full w-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        ) : hasLocalVideo ? (
          <div className="overflow-hidden rounded-2xl border border-goldBorder bg-black">
            <video
              ref={videoRef}
              src={video.localVideoSrc}
              poster={video.poster}
              controls
              autoPlay
              playsInline
              className="block max-h-[72vh] w-full object-contain"
            />
          </div>
        ) : (
          <div className="space-y-4">
            <div className="relative overflow-hidden rounded-2xl border border-goldBorder bg-creamSoft">
              <img
                src={video.poster}
                alt={video.title}
                className="block max-h-[65vh] w-full object-cover"
              />
            </div>
            <div className="flex items-start gap-3 rounded-2xl border border-goldBorder bg-creamSoft/70 p-4">
              <Film className="mt-0.5 h-5 w-5 shrink-0 text-orangePri" />
              <div className="text-sm text-ink">
                <p className="font-bold">Video Profil Organisasi</p>
                <p className="mt-1 text-muted">
                  Video profil resmi Pemuda Parlemen Indonesia — DPW Jawa Barat sedang dalam tahap publikasi.
                </p>
              </div>
            </div>
          </div>
        )}
      </ModalDialog>
    </>
  );
};

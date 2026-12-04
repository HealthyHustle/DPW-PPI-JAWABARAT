import React from 'react';
import {
  Award,
  BadgeCheck,
  Briefcase,
  Info,
  MapPin,
  RotateCcw,
  User,
} from 'lucide-react';
import { DpwMember } from '../types';
import { FlipCard } from './FlipCard';

interface MemberCardProps {
  member: DpwMember;
  isActive: boolean;
  isFlipped: boolean;
  onToggleFlip: (e: React.MouseEvent) => void;
}

export const MemberCard: React.FC<MemberCardProps> = ({
  member,
  isActive,
  isFlipped,
  onToggleFlip,
}) => {
  const stopPointer = (e: React.PointerEvent) => {
    e.stopPropagation();
  };

  // Mode 1 — Front Face: Foto anggota (utama), Nama anggota, Jabatan singkat, tombol "i"
  const frontFace = (
    <div
      className={`flex h-full w-full flex-col overflow-hidden rounded-3xl border bg-white transition-shadow ${
        isActive
          ? 'border-orangeSec shadow-editorial ring-2 ring-amberSoft/80'
          : 'border-goldBorder/80 shadow-card'
      }`}
    >
      <div className="relative flex-1 overflow-hidden bg-creamSoft">
        <img
          src={member.photo}
          alt={member.name}
          className="h-full w-full object-cover object-[center_20%]"
        />
        <button
          type="button"
          onPointerDown={stopPointer}
          onClick={onToggleFlip}
          aria-label={`Lihat informasi detail ${member.name}`}
          title="Lihat detail anggota"
          className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-goldBorder bg-white/95 text-orangePri shadow-card transition hover:scale-105 hover:border-orangePri hover:bg-orangePri hover:text-white"
        >
          <Info className="h-4 w-4" />
        </button>
      </div>

      <div className="border-t border-goldBorder/60 bg-cream px-5 py-3.5 text-center">
        <h3 className="text-lg font-extrabold leading-snug text-ink">
          {member.name}
        </h3>
        <p className="mt-1 text-xs font-semibold leading-snug text-orangePri sm:text-sm">
          {member.shortPosition}
        </p>
      </div>
    </div>
  );

  // Mode 2 — Back Face: Nama, Jabatan, Asal kota, Status jabatan, Status organisasi ("SUDAH KONFERENSI")
  const backFace = (
    <div
      className={`flex h-full w-full flex-col justify-between rounded-3xl border bg-white p-5 sm:p-6 ${
        isActive
          ? 'border-orangeSec shadow-editorial ring-2 ring-amberSoft/80'
          : 'border-goldBorder shadow-card'
      }`}
    >
      <div className="flex min-h-0 flex-1 flex-col">
        <div className="flex items-center justify-between gap-2 border-b border-goldBorder/60 pb-3">
          <div className="flex items-center gap-3">
            <img
              src={member.photo}
              alt=""
              aria-hidden="true"
              className="h-11 w-11 rounded-full border-2 border-amberSoft object-cover object-[center_20%]"
            />
            <div>
              <span className="block text-[10px] font-bold uppercase tracking-wider text-orangePri">
                Detail Pengurus DPW
              </span>
              <h3 className="text-sm font-extrabold text-ink sm:text-base">
                {member.name}
              </h3>
            </div>
          </div>

          <button
            type="button"
            onPointerDown={stopPointer}
            onClick={onToggleFlip}
            aria-label={`Kembali ke foto ${member.name}`}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-goldBorder bg-creamSoft text-ink transition hover:border-orangePri hover:bg-orangePri hover:text-white"
          >
            <RotateCcw className="h-4 w-4" />
          </button>
        </div>

        <dl className="mt-3 flex-1 space-y-2 overflow-y-auto pr-0.5 text-xs sm:text-sm">
          <div className="flex items-start gap-2.5 rounded-xl bg-creamSoft/55 px-3 py-2">
            <User className="mt-0.5 h-4 w-4 shrink-0 text-orangePri" />
            <div>
              <dt className="text-[10px] font-bold uppercase tracking-wider text-muted">
                Nama
              </dt>
              <dd className="font-bold text-ink">{member.name}</dd>
            </div>
          </div>

          <div className="flex items-start gap-2.5 rounded-xl bg-creamSoft/55 px-3 py-2">
            <Briefcase className="mt-0.5 h-4 w-4 shrink-0 text-orangePri" />
            <div>
              <dt className="text-[10px] font-bold uppercase tracking-wider text-muted">
                Jabatan
              </dt>
              <dd className="font-semibold text-ink">{member.jabatan}</dd>
            </div>
          </div>

          <div className="flex items-start gap-2.5 rounded-xl bg-creamSoft/55 px-3 py-2">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-orangePri" />
            <div>
              <dt className="text-[10px] font-bold uppercase tracking-wider text-muted">
                Asal Kota
              </dt>
              <dd className="font-semibold text-ink">{member.asalKota}</dd>
            </div>
          </div>

          <div className="flex items-start gap-2.5 rounded-xl bg-creamSoft/55 px-3 py-2">
            <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-orangePri" />
            <div>
              <dt className="text-[10px] font-bold uppercase tracking-wider text-muted">
                Status Jabatan
              </dt>
              <dd className="font-semibold text-ink">{member.statusJabatan}</dd>
            </div>
          </div>

          <div className="flex items-center justify-between gap-2 rounded-xl border border-goldBorder bg-amberSoft/40 px-3 py-2">
            <div className="flex items-center gap-2">
              <Award className="h-4 w-4 shrink-0 text-orangePri" />
              <dt className="text-[10px] font-bold uppercase tracking-wider text-ink">
                Status Organisasi
              </dt>
            </div>
            <dd className="rounded-full bg-orangePri px-2.5 py-0.5 text-[10px] font-extrabold tracking-wider text-white">
              {member.statusOrganisasi}
            </dd>
          </div>
        </dl>
      </div>

      <button
        type="button"
        onPointerDown={stopPointer}
        onClick={onToggleFlip}
        className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-full border border-goldBorder bg-creamSoft py-2 text-xs font-bold text-ink transition hover:border-orangePri hover:bg-orangePri hover:text-white"
      >
        <RotateCcw className="h-3.5 w-3.5" />
        <span>Kembali</span>
      </button>
    </div>
  );

  return <FlipCard isFlipped={isFlipped} front={frontFace} back={backFace} />;
};

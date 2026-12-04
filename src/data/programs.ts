import { ProgramItem, RoadmapMilestone } from '../types';

export const ROADMAP_MILESTONES: RoadmapMilestone[] = [
  {
    id: 'roadmap-1',
    period: 'Tahap 01 · 2025',
    programName: 'Penguatan Struktur & Konsolidasi Organisasi',
    description:
      'Penataan kepengurusan wilayah, koordinasi internal antarbidang, dan penguatan fondasi tata kelola DPW Jawa Barat.',
    target: 'Seluruh jajaran pengurus DPW PPI Jawa Barat',
    status: 'Program Prioritas',
    output: 'Pedoman kerja internal dan kalender agenda wilayah',
    expectedImpact: 'Struktur wilayah yang solid, tertib, dan siap menjalankan program kolaboratif.',
    isPlaceholder: false,
  },
  {
    id: 'roadmap-2',
    period: 'Tahap 02 · 2026',
    programName: 'Peningkatan Kapasitas & Forum Aspirasi Pemuda',
    description:
      'Penyelenggaraan kelas literasi parlemen, diskusi isu publik, serta forum penjaringan aspirasi pemuda lintas daerah.',
    target: 'Kader DPW, mahasiswa, dan komunitas pemuda Jawa Barat',
    status: 'Program Strategis',
    output: 'Rangkaian diskusi publik dan catatan aspirasi pemuda Jawa Barat',
    expectedImpact: 'Meningkatnya literasi demokrasi dan kecakapan analisis kebijakan generasi muda.',
    isPlaceholder: false,
  },
  {
    id: 'roadmap-3',
    period: 'Tahap 03 · 2027',
    programName: 'Kolaborasi Strategis & Summit Pemuda Parlemen',
    description:
      'Sinergi bersama lembaga legislatif, instansi pemerintah, perguruan tinggi, dan forum kolaborasi tingkat regional/nasional.',
    target: 'Pemuda se-Jawa Barat dan mitra kelembagaan strategis',
    status: 'Visi Jangka Panjang',
    output: 'Kemitraan lintas sektor dan forum puncak aspirasi pemuda',
    expectedImpact: 'Partisipasi pemuda yang berkelanjutan dalam mengawal kebijakan publik.',
    isPlaceholder: false,
  },
];

export const SHORT_TERM_PROGRAMS: ProgramItem[] = [
  {
    id: 'short-1',
    category: 'short',
    icon: 'users',
    name: 'Konsolidasi Internal & Tata Kelola',
    description:
      'Rapat kerja awal dan penyelarasan visi antarbidang kepengurusan DPW Jawa Barat.',
    period: 'Jangka Pendek',
    targetOutput: 'Struktur aktif dan kalender program kerja',
    status: 'Program Prioritas',
    objectives:
      'Menyatukan alur komunikasi dan pembagian peran seluruh bidang kepengurusan DPW PPI Jawa Barat.',
    isPlaceholder: false,
  },
  {
    id: 'short-2',
    category: 'short',
    icon: 'book',
    name: 'Kelas Literasi Parlemen & Kebijakan',
    description:
      'Pelatihan dasar mengenai fungsi legislasi, penganggaran, pengawasan, serta tata cara persidangan.',
    period: 'Jangka Pendek',
    targetOutput: 'Modul pembelajaran dan peningkatan kapasitas kader',
    status: 'Program Prioritas',
    objectives:
      'Membekali anggota dengan pemahaman praktis mengenai mekanisme kerja parlemen di Indonesia.',
    isPlaceholder: false,
  },
  {
    id: 'short-3',
    category: 'short',
    icon: 'megaphone',
    name: 'Kajian Isu Publik & Publikasi Digital',
    description:
      'Diskusi tematik berkala serta penguatan kanal informasi dan edukasi digital organisasi.',
    period: 'Jangka Pendek',
    targetOutput: 'Ringkasan kajian dan publikasi kanal resmi',
    status: 'Program Prioritas',
    objectives:
      'Menghadirkan ruang dialog kritis yang berbasis data bagi generasi muda Jawa Barat.',
    isPlaceholder: false,
  },
];

export const LONG_TERM_PROGRAMS: ProgramItem[] = [
  {
    id: 'long-1',
    category: 'long',
    icon: 'landmark',
    name: 'Jawa Barat Youth Parliamentary Forum',
    description:
      'Forum pertemuan tahunan pemuda lintas kabupaten/kota untuk merumuskan rekomendasi kebijakan daerah.',
    period: 'Jangka Panjang',
    targetOutput: 'Dokumen aspirasi pemuda Jawa Barat',
    status: 'Program Jangka Panjang',
    objectives:
      'Menjadi wadah utama dialog aspirasi pemuda Jawa Barat bersama pemangku kepentingan terkait.',
    isPlaceholder: false,
  },
  {
    id: 'long-2',
    category: 'long',
    icon: 'handshake',
    name: 'Ekosistem Kemitraan Lembaga & Kampus',
    description:
      'Kolaborasi jangka panjang bersama lembaga legislatif, instansi daerah, dan perguruan tinggi.',
    period: 'Jangka Panjang',
    targetOutput: 'Jejaring kemitraan aktif lintas sektor',
    status: 'Program Jangka Panjang',
    objectives:
      'Memperluas jangkauan program edukasi demokrasi dan keterlibatan pemuda di seluruh Jawa Barat.',
    isPlaceholder: false,
  },
  {
    id: 'long-3',
    category: 'long',
    icon: 'compass',
    name: 'Pusat Kajian & Aspirasi Pemuda',
    description:
      'Pengembangan pusat riset ringan dan arsip gagasan pemuda terkait pembangunan daerah berkelanjutan.',
    period: 'Jangka Panjang',
    targetOutput: 'Repositori kajian kebijakan pemuda',
    status: 'Program Jangka Panjang',
    objectives:
      'Membangun kontribusi intelektual pemuda yang terukur dan relevan bagi perumusan kebijakan publik.',
    isPlaceholder: false,
  },
];

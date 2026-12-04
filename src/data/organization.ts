import { OrganizationConfig } from '../types';

export const ORGANIZATION_DATA: OrganizationConfig = {
  name: 'PEMUDA PARLEMEN INDONESIA',
  region: 'DEWAN PENGURUS WILAYAH JAWA BARAT',
  shortRegion: 'DPW Jawa Barat',
  heroDescription:
    'Wadah partisipasi, pengembangan kapasitas, dan kolaborasi generasi muda dalam memahami serta mengawal dinamika demokrasi dan parlemen Indonesia di Jawa Barat.',
  dppTitle: 'Dewan Pengurus Pusat Pemuda Parlemen Indonesia',
  dppSummary:
    'Sebagai bagian dari Dewan Pengurus Pusat Pemuda Parlemen Indonesia, DPW Jawa Barat berkomitmen mengawal aspirasi pemuda, literasi parlemen, dan kolaborasi daerah.',
  dppShortTagline: 'Bersama Pemuda, Mengawal Aspirasi Bangsa',
  certificatePdf: {
    label: 'SURAT KETERANGAN AKTIF',
    sublabel: 'DEWAN PENGURUS WILAYAH JAWA BARAT',
    url: '/assets/documents/surat-keterangan-aktif-dpw-jabar.pdf',
    fileName: 'Surat-Keterangan-Aktif-DPW-PPI-Jawa-Barat.pdf',
    isPlaceholder: false,
  },
  video: {
    title: 'Perjalanan dan Semangat Pemuda Parlemen Indonesia',
    subtitle: 'Video profil resmi Pemuda Parlemen Indonesia — DPW Jawa Barat',
    poster: '/assets/konferensi/2.jpg',
    localVideoSrc: '/assets/videos/video-profil.mp4',
    youtubeEmbedUrl: '',
    isPlaceholder: false,
  },
  contact: {
    email: 'dpwppijawabarat@gmail.com',
    contactPersonName: 'Contact Person DPW PPI Jawa Barat',
    contactPersonPhone: '+62 859-4428-4317',
    whatsappUrl:
      'https://wa.me/6285944284317?text=Halo%20DPW%20PPI%20Jawa%20Barat%2C%20kami%20ingin%20berkolaborasi%20dan%20bersinergi.',
    isPlaceholder: false,
  },
  synergy: {
    targetEmail: 'dpwppijawabarat@gmail.com',
    spreadsheetId: '1fuvf5vhbRNtPb-pJP1GpHL9eKtyby9nXnr75JqRnZE0',
    spreadsheetUrl:
      'https://docs.google.com/spreadsheets/d/1fuvf5vhbRNtPb-pJP1GpHL9eKtyby9nXnr75JqRnZE0/edit?usp=sharing',
    webhookUrl:
      'https://script.google.com/macros/s/AKfycbybzZKxazkZU3xC3mFUugQ1lxw3Ko1PYuRWNYbki-yaDr4DoF1nlLG2L5ib0KcAojCnZg/exec',
    fields: [
      'Edukasi & Literasi Parlemen',
      'Diskusi & Kajian Isu Publik',
      'Kolaborasi Event & Forum Pemuda',
      'Kemitraan Media & Publikasi',
      'Kunjungan & Audiensi Kelembagaan',
      'Kolaborasi Lainnya',
    ],
  },
  socials: [
    {
      platform: 'instagram',
      label: 'Instagram',
      handle: '@ppijawabarat',
      url: '#kontak',
      isPlaceholder: false,
    },
    {
      platform: 'youtube',
      label: 'YouTube',
      handle: 'Pemuda Parlemen Indonesia',
      url: '#kontak',
      isPlaceholder: false,
    },
    {
      platform: 'tiktok',
      label: 'TikTok',
      handle: '@ppijawabarat',
      url: '#kontak',
      isPlaceholder: false,
    },
    {
      platform: 'x',
      label: 'X / Twitter',
      handle: '@ppijawabarat',
      url: '#kontak',
      isPlaceholder: false,
    },
  ],
};

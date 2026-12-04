import React, { useState } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  FileSpreadsheet,
  Mail,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { useSiteContent } from '../context/ContentContext';

interface FormValues {
  lembaga: string;
  kontak: string;
  bidang: string;
  topik: string;
}

interface FormErrors {
  lembaga?: string;
  kontak?: string;
  bidang?: string;
  topik?: string;
}

export const ContactSection: React.FC = () => {
  const { organization } = useSiteContent();
  const { contact, synergy } = organization;

  const targetEmail = synergy?.targetEmail || contact.email;
  const spreadsheetUrl = synergy?.spreadsheetUrl || '';
  const spreadsheetId = synergy?.spreadsheetId || '';
  const webhookUrl = synergy?.webhookUrl || '';
  const fieldOptions = synergy?.fields?.length
    ? synergy.fields
    : [
        'Edukasi & Literasi Parlemen',
        'Diskusi & Kajian Isu Publik',
        'Kolaborasi Event & Forum Pemuda',
        'Kemitraan Media & Publikasi',
        'Kunjungan & Audiensi Kelembagaan',
        'Kolaborasi Lainnya',
      ];

  const [values, setValues] = useState<FormValues>({
    lembaga: '',
    kontak: '',
    bidang: fieldOptions[0],
    topik: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState<{
    ok: boolean;
    message: string;
    sheetSynced: boolean;
    emailSent: boolean;
  } | null>(null);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!values.lembaga.trim()) {
      next.lembaga = 'Nama lembaga atau komunitas wajib diisi.';
    }
    if (!values.kontak.trim()) {
      next.kontak = 'Kontak person (email atau WhatsApp) wajib diisi.';
    }
    if (!values.bidang.trim()) {
      next.bidang = 'Pilih salah satu bidang sinergi.';
    }
    if (!values.topik.trim() || values.topik.trim().length < 8) {
      next.topik = 'Tuliskan topik diskusi minimal 8 karakter.';
    }
    return next;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    setSubmitState(null);

    const waktu = new Date().toLocaleString('id-ID', { timeZone: 'Asia/Jakarta' });
    const payload = {
      waktu,
      lembaga: values.lembaga.trim(),
      kontak: values.kontak.trim(),
      bidang: values.bidang.trim(),
      topik: values.topik.trim(),
      spreadsheetId,
    };

    let sheetSynced = false;
    let emailSent = false;

    try {
      // 1. Live Google Spreadsheet + Email Sync via Google Apps Script Web App webhook when configured
      if (webhookUrl.trim()) {
        try {
          await fetch(webhookUrl.trim(), {
            method: 'POST',
            mode: 'no-cors',
            headers: { 'Content-Type': 'text/plain;charset=utf-8' },
            body: JSON.stringify(payload),
          });
          sheetSynced = true;
          emailSent = true;
        } catch {
          sheetSynced = false;
        }
      }

      // 2. Fallback Direct Email Delivery to dpwppijawabarat@gmail.com via FormSubmit AJAX when Apps Script webhook is not yet configured
      if (!emailSent) {
        try {
          const emailRes = await fetch(
            `https://formsubmit.co/ajax/${encodeURIComponent(targetEmail)}`,
            {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                Accept: 'application/json',
              },
              body: JSON.stringify({
                _subject: `[Sinergi DPW PPI Jabar] Permintaan Kolaborasi — ${payload.lembaga}`,
                _template: 'table',
                Waktu_Pengajuan: payload.waktu,
                Nama_Lembaga_Komunitas: payload.lembaga,
                Kontak_Person: payload.kontak,
                Bidang_Sinergi: payload.bidang,
                Topik_Diskusi: payload.topik,
              }),
            }
          );
          emailSent = emailRes.ok;
        } catch {
          emailSent = false;
        }
      }

      if (sheetSynced || emailSent) {
        setSubmitState({
          ok: true,
          sheetSynced,
          emailSent,
          message:
            'Permintaan sinergi berhasil dikirim dan tercatat untuk ditindaklanjuti oleh DPW PPI Jawa Barat.',
        });
        setValues({
          lembaga: '',
          kontak: '',
          bidang: fieldOptions[0],
          topik: '',
        });
      } else {
        setSubmitState({
          ok: false,
          sheetSynced: false,
          emailSent: false,
          message:
            'Pengiriman otomatis sedang terkendala jaringan. Anda dapat langsung menghubungi email atau WhatsApp resmi kami di samping.',
        });
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div id="kontak" className="mx-auto mt-14 max-w-7xl scroll-mt-24 px-4 pb-8 sm:px-6 lg:px-8">
      <div className="rounded-3xl border border-goldBorder bg-gradient-to-br from-creamSoft via-white to-amberSoft/40 p-6 shadow-editorial sm:p-10">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Left Column: Headline, Official Email, WhatsApp & Live Spreadsheet Link */}
          <div className="lg:col-span-5">
            <div className="flex items-start gap-4">
              <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-cta-gradient text-white shadow-pill">
                <Mail className="h-6 w-6" />
              </span>
              <div>
                <h3 className="text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
                  BERSINERGI <span className="text-orangePri">BERSAMA KAMI</span>
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
                  Bersama membangun generasi muda yang aktif, berintegritas, dan berkontribusi bagi Indonesia.
                </p>
              </div>
            </div>

            <div className="mt-6 space-y-3 rounded-2xl border border-goldBorder/80 bg-white/95 p-5 shadow-card">
              <a
                href={`mailto:${contact.email}`}
                className="flex items-center gap-3 rounded-xl bg-creamSoft/60 px-4 py-3 text-sm font-semibold text-ink transition hover:bg-creamSoft"
              >
                <Mail className="h-4 w-4 shrink-0 text-orangePri" />
                <span className="break-all">{contact.email}</span>
              </a>

              <a
                href={contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 rounded-xl bg-creamSoft/60 px-4 py-3 text-sm transition hover:bg-creamSoft"
              >
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-orangePri" />
                <div>
                  <p className="font-bold text-ink">{contact.contactPersonName}</p>
                  <p className="font-semibold text-orangePri">{contact.contactPersonPhone}</p>
                </div>
              </a>
            </div>

            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-goldBorder bg-white px-5 py-2.5 text-xs font-bold text-ink shadow-sm transition hover:border-orangePri hover:text-orangePri sm:text-sm"
              >
                <MessageCircle className="h-4 w-4 text-orangePri" />
                <span>Chat WhatsApp</span>
              </a>

              {spreadsheetUrl && (
                <a
                  href={spreadsheetUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-goldBorder bg-white px-5 py-2.5 text-xs font-bold text-orangePri shadow-sm transition hover:border-orangePri hover:bg-creamSoft sm:text-sm"
                >
                  <FileSpreadsheet className="h-4 w-4" />
                  <span>Lihat Rekap Spreadsheet</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>

          {/* Right Column: Interactive Synergy Request Form */}
          <div className="rounded-3xl border border-goldBorder/90 bg-white p-6 shadow-card lg:col-span-7 sm:p-7">
            <div className="border-b border-goldBorder/50 pb-4">
              <h4 className="text-lg font-extrabold text-ink sm:text-xl">
                Ajukan Permintaan Sinergi
              </h4>
              <p className="mt-1 text-xs text-muted sm:text-sm">
                Isi formulir di bawah ini. Pengajuan langsung diteruskan ke email{' '}
                <strong className="text-ink">{targetEmail}</strong> dan tercatat live pada Google Spreadsheet.
              </p>
            </div>

            <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="synergy-lembaga"
                    className="block text-xs font-bold text-ink"
                  >
                    Nama Lembaga / Komunitas
                  </label>
                  <input
                    id="synergy-lembaga"
                    type="text"
                    value={values.lembaga}
                    onChange={(e) => setValues((v) => ({ ...v, lembaga: e.target.value }))}
                    placeholder="Contoh: BEM Universitas / Komunitas Pemuda"
                    className="mt-1.5 w-full rounded-xl border border-goldBorder bg-cream px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-orangePri focus:outline-none"
                  />
                  {errors.lembaga && (
                    <p className="mt-1 text-xs font-semibold text-red-600">
                      {errors.lembaga}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="synergy-kontak"
                    className="block text-xs font-bold text-ink"
                  >
                    Kontak Person (Email / WhatsApp)
                  </label>
                  <input
                    id="synergy-kontak"
                    type="text"
                    value={values.kontak}
                    onChange={(e) => setValues((v) => ({ ...v, kontak: e.target.value }))}
                    placeholder="Email atau nomor WhatsApp aktif"
                    className="mt-1.5 w-full rounded-xl border border-goldBorder bg-cream px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-orangePri focus:outline-none"
                  />
                  {errors.kontak && (
                    <p className="mt-1 text-xs font-semibold text-red-600">
                      {errors.kontak}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="synergy-bidang"
                  className="block text-xs font-bold text-ink"
                >
                  Pilihan Bidang Sinergi
                </label>
                <select
                  id="synergy-bidang"
                  value={values.bidang}
                  onChange={(e) => setValues((v) => ({ ...v, bidang: e.target.value }))}
                  className="mt-1.5 w-full rounded-xl border border-goldBorder bg-cream px-3.5 py-2.5 text-sm font-medium text-ink focus:border-orangePri focus:outline-none"
                >
                  {fieldOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
                {errors.bidang && (
                  <p className="mt-1 text-xs font-semibold text-red-600">
                    {errors.bidang}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="synergy-topik"
                  className="block text-xs font-bold text-ink"
                >
                  Topik yang Perlu Didiskusikan
                </label>
                <textarea
                  id="synergy-topik"
                  rows={3}
                  value={values.topik}
                  onChange={(e) => setValues((v) => ({ ...v, topik: e.target.value }))}
                  placeholder="Jelaskan agenda, tujuan, atau topik kolaborasi yang ingin didiskusikan..."
                  className="mt-1.5 w-full rounded-xl border border-goldBorder bg-cream px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-orangePri focus:outline-none"
                />
                {errors.topik && (
                  <p className="mt-1 text-xs font-semibold text-red-600">
                    {errors.topik}
                  </p>
                )}
              </div>

              {submitState && (
                <div
                  role="status"
                  className={`rounded-2xl border p-4 text-xs sm:text-sm ${
                    submitState.ok
                      ? 'border-emerald-300 bg-emerald-50 text-emerald-950'
                      : 'border-amber-300 bg-amber-50 text-amber-950'
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                    <div className="space-y-1">
                      <p className="font-bold">{submitState.message}</p>
                      <p className="text-xs opacity-85">
                        {submitState.sheetSynced ? '✓ Tercatat live di Google Spreadsheet' : ''}
                        {submitState.sheetSynced && submitState.emailSent ? ' · ' : ''}
                        {submitState.emailSent ? `✓ Diteruskan ke ${targetEmail}` : ''}
                      </p>
                      {spreadsheetUrl && submitState.sheetSynced && (
                        <a
                          href={spreadsheetUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 pt-1 text-xs font-bold text-orangePri underline"
                        >
                          <span>Buka Google Spreadsheet</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="bg-cta-gradient inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-bold text-white shadow-pill transition hover:-translate-y-0.5 hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Send className="h-4 w-4" />
                <span>{submitting ? 'Mengirim Pengajuan...' : 'Kirim Pengajuan Sinergi'}</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

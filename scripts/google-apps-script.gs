/**
 * GOOGLE APPS SCRIPT — WEBHOOK LIVE UPDATE SPREADSHEET & EMAIL DPW PPI JAWA BARAT
 *
 * Cara Deploy (untuk hosting statis agar form web tetap menulis ke Google Sheet 24/7):
 * 1. Buka Google Sheet: https://docs.google.com/spreadsheets/d/1fuvf5vhbRNtPb-pJP1GpHL9eKtyby9nXnr75JqRnZE0/edit
 * 2. Klik menu Extensions -> Apps Script.
 * 3. Hapus kode default, lalu tempel seluruh isi file ini dan klik Save.
 * 4. Klik Deploy -> New deployment -> pilih Type: Web app.
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 5. Salin Web App URL yang muncul, lalu tempel ke `organization.synergy.webhookUrl`
 *    di file `public/konten-website.json` (dan/atau `src/data/organization.ts`).
 */

var SPREADSHEET_ID = '1fuvf5vhbRNtPb-pJP1GpHL9eKtyby9nXnr75JqRnZE0';
var SHEET_NAME = 'Pengajuan_Sinergi';
var TARGET_EMAIL = 'dpwppijawabarat@gmail.com';

function doGet() {
  return ContentService.createTextOutput(
    JSON.stringify({
      ok: true,
      status: 'Webhook Sinergi DPW PPI Jawa Barat aktif',
      spreadsheetId: SPREADSHEET_ID,
      sheetName: SHEET_NAME,
    })
  ).setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  try {
    var raw = (e && e.postData && e.postData.contents) ? e.postData.contents : '{}';
    var data = JSON.parse(raw);

    var waktu = data.waktu || new Date().toLocaleString('id-ID', { timeZone: 'Asia/Jakarta' });
    var lembaga = (data.lembaga || '').trim();
    var kontak = (data.kontak || '').trim();
    var bidang = (data.bidang || '').trim();
    var topik = (data.topik || '').trim();

    if (!lembaga || !kontak || !bidang || !topik) {
      return ContentService.createTextOutput(
        JSON.stringify({ ok: false, error: 'Semua kolom wajib diisi.' })
      ).setMimeType(ContentService.MimeType.JSON);
    }

    var ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    var sheet = ss.getSheetByName(SHEET_NAME) || ss.getSheets()[0];
    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        'Waktu Pengajuan',
        'Nama Lembaga / Komunitas',
        'Kontak Person (Email / WhatsApp)',
        'Bidang Sinergi',
        'Topik yang Didiskusikan',
        'Status',
      ]);
    }
    sheet.appendRow([waktu, lembaga, kontak, bidang, topik, 'Baru Masuk']);

    var subject = '[Sinergi DPW PPI Jabar] Permintaan Kolaborasi: ' + lembaga;
    var body =
      'Terdapat pengajuan permintaan sinergi baru melalui website DPW PPI Jawa Barat:\n\n' +
      'Waktu Pengajuan  : ' + waktu + '\n' +
      'Nama Lembaga     : ' + lembaga + '\n' +
      'Kontak Person    : ' + kontak + '\n' +
      'Bidang Sinergi   : ' + bidang + '\n' +
      'Topik Diskusi    : ' + topik + '\n\n' +
      'Lihat rekap live di Spreadsheet:\n' +
      'https://docs.google.com/spreadsheets/d/' + SPREADSHEET_ID + '/edit?usp=sharing\n';

    MailApp.sendEmail(TARGET_EMAIL, subject, body);

    return ContentService.createTextOutput(
      JSON.stringify({ ok: true, message: 'Berhasil dicatat ke Spreadsheet & email terkirim.' })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ ok: false, error: String(err) })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}

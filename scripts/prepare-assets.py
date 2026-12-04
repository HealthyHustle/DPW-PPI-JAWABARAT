import io
import os
import shutil
import urllib.request
from collections import deque
from PIL import Image, ImageDraw, ImageFont, ImageOps
import pillow_heif

pillow_heif.register_heif_opener()

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ASET = os.path.join(ROOT, 'ASET')
PUB_ASSETS = os.path.join(ROOT, 'public', 'assets')

DIRS = [
    'logo',
    'backgrounds',
    'pembina',
    'dpp',
    'dpw',
    'konferensi',
    'mk',
    'dprd-jabar',
    'videos',
    'news',
    'documents',
    'placeholders',
]

for d in DIRS:
    os.makedirs(os.path.join(PUB_ASSETS, d), exist_ok=True)


# 1. Logo — remove outer white background cleanly without touching inner white text/art
def make_logo_transparent(src: str, dst_public: str, dst_aset_copy: str) -> None:
    img = Image.open(src).convert('RGBA')
    w, h = img.size
    px = img.load()

    def is_outer_white(r: int, g: int, b: int) -> bool:
        return min(r, g, b) >= 225 and (max(r, g, b) - min(r, g, b)) <= 30

    outer_bg = [[False] * w for _ in range(h)]
    q: deque[tuple[int, int]] = deque()

    for x in range(w):
        for y in (0, h - 1):
            r, g, b, _ = px[x, y]
            if is_outer_white(r, g, b) and not outer_bg[y][x]:
                outer_bg[y][x] = True
                q.append((x, y))
    for y in range(h):
        for x in (0, w - 1):
            r, g, b, _ = px[x, y]
            if is_outer_white(r, g, b) and not outer_bg[y][x]:
                outer_bg[y][x] = True
                q.append((x, y))

    while q:
        cx, cy = q.popleft()
        for nx, ny in ((cx - 1, cy), (cx + 1, cy), (cx, cy - 1), (cx, cy + 1)):
            if 0 <= nx < w and 0 <= ny < h and not outer_bg[ny][nx]:
                r, g, b, _ = px[nx, ny]
                if is_outer_white(r, g, b):
                    outer_bg[ny][nx] = True
                    q.append((nx, ny))

    # Build 2px ring adjacent to outer_bg for anti-aliased fringe removal
    near_outer = [[False] * w for _ in range(h)]
    for y in range(h):
        for x in range(w):
            if outer_bg[y][x]:
                continue
            found = False
            for dy in range(-2, 3):
                for dx in range(-2, 3):
                    nx, ny = x + dx, y + dy
                    if 0 <= nx < w and 0 <= ny < h and outer_bg[ny][nx]:
                        found = True
                        break
                if found:
                    break
            near_outer[y][x] = found

    for y in range(h):
        for x in range(w):
            r, g, b, _ = px[x, y]
            if outer_bg[y][x]:
                px[x, y] = (0, 0, 0, 0)
            elif near_outer[y][x]:
                whiteness = min(r, g, b)
                if whiteness > 190 and (r - b) < 45:
                    alpha = int(max(0, min(255, (250 - whiteness) * 4.2)))
                    if alpha <= 8:
                        px[x, y] = (0, 0, 0, 0)
                    else:
                        a = alpha / 255.0
                        nr = max(0, min(255, int((r - (1.0 - a) * 255) / a)))
                        ng = max(0, min(255, int((g - (1.0 - a) * 255) / a)))
                        nb = max(0, min(255, int((b - (1.0 - a) * 255) / a)))
                        # Bias faint grey rim toward warm medallion gold
                        nr = int(nr * 0.65 + 212 * 0.35)
                        ng = int(ng * 0.65 + 158 * 0.35)
                        nb = int(nb * 0.65 + 24 * 0.35)
                        px[x, y] = (nr, ng, nb, alpha)

    cropped = img.crop((0, 11, 101, 112))
    cropped.save(dst_public, 'PNG')
    cropped.save(dst_aset_copy, 'PNG')
    print(f'Saved transparent logo -> {dst_public} & {dst_aset_copy} ({cropped.size[0]}x{cropped.size[1]})')


make_logo_transparent(
    os.path.join(ASET, 'LOGO', 'LOGO.png'),
    os.path.join(PUB_ASSETS, 'logo', 'logo-ppi-jabar.png'),
    os.path.join(ASET, 'LOGO', 'LOGO-nobg.png'),
)


# 1b. Gedung Sate Photo Cutout (remove blue sky, warm editorial blend, smooth edge vignette)
def prepare_gedung_sate_bg(src: str, dst: str) -> None:
    img = ImageOps.exif_transpose(Image.open(src)).convert('RGB')
    cropped = img.crop((60, 230, 1140, 860)).resize((1080, 630), Image.Resampling.LANCZOS)
    w, h = cropped.size
    out = cropped.convert('RGBA')
    px = out.load()

    sky_limit_y = int(h * 0.72)

    # Flood-mark sky-reachable blue pixels from top/upper-sides so shadows/pool below stay solid
    sky_mask = [[False] * w for _ in range(h)]
    q: deque[tuple[int, int]] = deque()

    def is_sky_candidate(r: int, g: int, b: int) -> bool:
        blueness = min(b - r, int((b - g) * 1.45))
        return blueness > 16 and b > 105

    for x in range(w):
        r, g, b, _ = px[x, 0]
        if is_sky_candidate(r, g, b):
            sky_mask[0][x] = True
            q.append((x, 0))
    for y in range(sky_limit_y):
        for x in (0, w - 1):
            r, g, b, _ = px[x, y]
            if is_sky_candidate(r, g, b) and not sky_mask[y][x]:
                sky_mask[y][x] = True
                q.append((x, y))

    while q:
        cx, cy = q.popleft()
        for nx, ny in ((cx - 1, cy), (cx + 1, cy), (cx, cy - 1), (cx, cy + 1)):
            if 0 <= nx < w and 0 <= ny < sky_limit_y and not sky_mask[ny][nx]:
                r, g, b, _ = px[nx, ny]
                if is_sky_candidate(r, g, b):
                    sky_mask[ny][nx] = True
                    q.append((nx, ny))

    # Also catch small enclosed sky gaps between palm leaves in upper sky region
    for y in range(int(h * 0.52)):
        for x in range(w):
            if not sky_mask[y][x]:
                r, g, b, _ = px[x, y]
                if min(b - r, int((b - g) * 1.45)) >= 32 and b > 130:
                    sky_mask[y][x] = True

    for y in range(h):
        # Smooth left (10%), right (10%), and bottom (20%) fade factors
        fx_left = min(1.0, x_norm := (1.0))  # placeholder overwritten per-x
        fy_bot = 1.0 if y < int(h * 0.80) else max(0.0, (h - 1 - y) / (h * 0.20))
        for x in range(w):
            r, g, b, _ = px[x, y]
            fx_l = 1.0 if x >= int(w * 0.10) else x / (w * 0.10)
            fx_r = 1.0 if x < int(w * 0.90) else (w - 1 - x) / (w * 0.10)
            edge_fade = fx_l * fx_r * fy_bot

            if y < sky_limit_y and sky_mask[y][x]:
                blueness = min(b - r, int((b - g) * 1.45))
                if blueness >= 42:
                    sky_alpha = 0
                elif blueness <= 18:
                    sky_alpha = 255
                else:
                    sky_alpha = int(255 * (42 - blueness) / (42 - 18))
            else:
                sky_alpha = 255

            alpha = int(sky_alpha * edge_fade)
            if alpha <= 0:
                px[x, y] = (0, 0, 0, 0)
                continue

            # Decontaminate blue spill on semi-transparent edges (palm fronds, spire, roof)
            if 10 < alpha < 245:
                b = min(b, max(r, g))

            # Subtle warm editorial color harmony
            wr = min(255, int(r * 1.04 + 6))
            wg = min(255, int(g * 1.01 + 3))
            wb = max(0, int(b * 0.94))
            px[x, y] = (wr, wg, wb, alpha)

    out.save(dst, 'PNG', optimize=True)
    print(f'Saved Gedung Sate cutout -> {dst} ({w}x{h})')


prepare_gedung_sate_bg(
    os.path.join(ASET, 'background gedung sate.jpg'),
    os.path.join(PUB_ASSETS, 'backgrounds', 'gedung-sate.png'),
)


def save_portrait(src: str, dst: str, max_dim: int = 1000) -> None:
    img = ImageOps.exif_transpose(Image.open(src))
    if img.mode in ('RGBA', 'P'):
        bg = Image.new('RGB', img.size, (255, 244, 223))  # #FFF4DF warm cream
        if img.mode == 'RGBA':
            bg.paste(img, mask=img.split()[3])
            img = bg
        else:
            img = img.convert('RGB')
    else:
        img = img.convert('RGB')
    img.thumbnail((max_dim, max_dim), Image.Resampling.LANCZOS)
    img.save(dst, 'JPEG', quality=90, optimize=True)
    print(f'Saved {dst} ({img.size[0]}x{img.size[1]})')


# 2. Dewan Pembina (4 official photos)
pembina_map = {
    'Ketua DPD RI Sultan Bachtiar Najamudin.jpg': 'sultan-bachtiar-najamudin.jpg',
    'Tamsil Linrung Wakil Ketua DPD RI.jpg': 'tamsil-linrung.jpg',
    'Dr. Lia Istifhama Anggota DPD RI.jpg': 'lia-istifhama.jpg',
    'Khaeria Ulfarani Rahman Founder PPI.jpg': 'khaeria-ulfarani-rahman.jpg',
}
for src_name, dst_name in pembina_map.items():
    save_portrait(
        os.path.join(ASET, 'DEWAN PEMBINA', src_name),
        os.path.join(PUB_ASSETS, 'pembina', dst_name),
    )

# 3. Dewan Pengurus Pusat (5 official photos)
dpp_map = {
    'Ir. Saripudin, S.T. ( Direktur Eksekutif ).jpg': 'saripudin.jpg',
    'Esteria Tamba, S.Sos. ( Sekretaris Jenderal ).jpg': 'esteria-tamba.jpg',
    'Mehdi Fiqiah Siregar, S.H., C.L.A. ( Sekertaris Jendral ).png': 'mehdi-fiqiah-siregar.jpg',
    'Nurul Fadhilah Susantri ( Bendahara Eksekutif ).png': 'nurul-fadhilah-susantri.jpg',
    'Nida Ghaida Fauziyyah ( Komunikasi Antar Lembaga dan Media Informasi Digital ).png': 'nida-ghaida-fauziyyah.jpg',
}
for src_name, dst_name in dpp_map.items():
    save_portrait(
        os.path.join(ASET, 'DEWAN PENGURUS PUSAT', src_name),
        os.path.join(PUB_ASSETS, 'dpp', dst_name),
    )

# 4. DPW Jawa Barat Members (5 new studio-retouched .jpg portraits)
dpw_map = {
    'Alisa Nurillah Auliyasin.jpg': 'alisa-nurillah-auliyasin.jpg',
    'Candra Kurniawan, S.Sos.jpg': 'candra-kurniawan.jpg',
    'Faisal Rizky Ramadandi.jpg': 'faisal-rizky-ramadandi.jpg',
    'Muhammad Firdaus Daffarachman.jpg': 'muhammad-firdaus-daffarachman.jpg',
    'Muhammad Rahmat.jpg': 'muhammad-rahmat.jpg',
}
for src_name, dst_name in dpw_map.items():
    save_portrait(
        os.path.join(ASET, 'DPW PPI', src_name),
        os.path.join(PUB_ASSETS, 'dpw', dst_name),
        max_dim=1000,
    )

# 4b. Konferensi Pemuda Parlemen Indonesia (4 official photos)
for fname in ('1.jpg', '2.jpg', '3.jpg', '4.jpg'):
    save_portrait(
        os.path.join(ASET, 'KONFERENSI PEMUDA PARLEMEN INDONESIA', fname),
        os.path.join(PUB_ASSETS, 'konferensi', fname),
        max_dim=1400,
    )

# 4c. Diskusi Mahkamah Konstitusi (3 official photos incl. HEIC)
mk_map = {
    '024A1690.JPG': 'mk-1.jpg',
    '024A1804.JPG': 'mk-2.jpg',
    'IMG_2135.HEIC': 'mk-3.jpg',
}
for src_name, dst_name in mk_map.items():
    save_portrait(
        os.path.join(ASET, 'DIKUSI MAHKAMAH KONSTITUSI', src_name),
        os.path.join(PUB_ASSETS, 'mk', dst_name),
        max_dim=1400,
    )

# 4d. Audiensi DPRD Provinsi Jawa Barat (5 official photos incl. HEIC)
dprd_map = {
    'WhatsApp Image 2026-10-14 at 19.12.16.jpeg': 'dprd-1.jpg',
    'IMG_9917.HEIC': 'dprd-2.jpg',
    'IMG_9974.HEIC': 'dprd-3.jpg',
    'IMG_9962.HEIC': 'dprd-4.jpg',
    'WhatsApp Image 2026-10-14 at 17.17.19.jpeg': 'dprd-5.jpg',
}
for src_name, dst_name in dprd_map.items():
    save_portrait(
        os.path.join(ASET, 'AUDIENSI DPRD PROVINSI JAWA BARAT', src_name),
        os.path.join(PUB_ASSETS, 'dprd-jabar', dst_name),
        max_dim=1400,
    )

# 4e. Video Profil Organisasi (MP4)
video_src = os.path.join(ASET, 'Video Profil', 'VIDEO.mp4')
video_dst = os.path.join(PUB_ASSETS, 'videos', 'video-profil.mp4')
if os.path.exists(video_src):
    if not os.path.exists(video_dst) or os.path.getsize(video_src) != os.path.getsize(video_dst):
        shutil.copy2(video_src, video_dst)
        print(f'Copied video -> {video_dst}')
    else:
        print(f'Video already up-to-date -> {video_dst}')

# 4c. Download real news thumbnails locally
news_images = {
    'suaratime.jpg': 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEi-pIXHyc-2EjhLpPxCY6jJdUc5qkzZ-msTAxzzVZGCxQ9rGKua0CGDfSHVuN03Ax0bYVxfYpg-nKOW_nsp0DsFRWbqTXYAsti_tk-wdOVuuKQyQQFB-qcl92fNUzwbY8BVflPGrOPtwCSqs8tIQ2GcldjhhqnjVdydIA04eJsBYeUg_96RipSp35hAaXtU/w640-h498/42931.jpg',
    'serikatpost.jpg': 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEg_cf1XJemCLlQBv3E7nVmoutiBoGDa-1sr-ONsSeNZ84ZNESphk2isngRfYU3lKGQyLDhLQhyphenhyphenk_sMKPJqpC4iVfjKkI9VNAJDqfoN16hH8UzuVKi6dv8chhACkPBkASt41ndPrsD-3EQVzKj6fH6pdIBkxXqjlnER8TPlsiDvrHK4sfonz54Uyn8RWxNY/w1200-h630-p-k-no-nu/42931.jpg',
    'porosmerdeka.jpg': 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgnNJ-O8iVneCkytWCUCcZwnpiAETc6wvxbo3-L3rXuqjKmyGNx5QKs9ZnJjHv4Fl-JXITutUOv0uIgLzGdqFPjiHRWIt7VKkU2bGHx1Iwe1jwF-IKd2nTvbeWDZ7wlHA4rUmBRmePZtKwKH3SBZiz5CnY2FPG_k4tqMa1-hji3cnZZyRHhHvx1B_n3lsgi/w1200-h675-p-k-no-nu/WhatsApp%20Image%202026-11-17%20at%2022.12.28.jpeg',
    'lensidn.jpg': 'https://lensidn.com/wp-content/uploads/2026/11/whatsapp-image-2026-11-17-at-22-12-28.webp',
}
for dst_name, url in news_images.items():
    req = urllib.request.Request(
        url,
        headers={
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/130.0.0.0 Safari/537.36'
        },
    )
    with urllib.request.urlopen(req, timeout=20) as resp:
        raw = resp.read()
    img = ImageOps.exif_transpose(Image.open(io.BytesIO(raw))).convert('RGB')
    img.thumbnail((1200, 1200), Image.Resampling.LANCZOS)
    out = os.path.join(PUB_ASSETS, 'news', dst_name)
    img.save(out, 'JPEG', quality=88, optimize=True)
    print(f'Downloaded news image -> {out} ({img.size[0]}x{img.size[1]})')


# 5. Valid 1-page Placeholder SK Aktif PDF
def write_placeholder_pdf(pdf_path: str) -> None:
    lines = [
        'PEMUDA PARLEMEN INDONESIA',
        'DEWAN PENGURUS WILAYAH JAWA BARAT',
        '------------------------------------------------------------------',
        'PLACEHOLDER DOKUMEN: SURAT KETERANGAN AKTIF DPW JAWA BARAT',
        '',
        'Status: Menunggu unggahan dokumen resmi PDF.',
        'Silakan ganti file ini di:',
        '  public/assets/documents/surat-keterangan-aktif-dpw-jabar.pdf',
        'atau ubah konfigurasi certificatePdf di src/data/organization.ts.',
        '',
        'Catatan: File ini hanya placeholder fungsional agar fitur',
        'unduh dan pratinjau PDF berjalan tanpa error.',
    ]
    stream_cmds = ['BT', '/F1 13 Tf', '56 760 Td', '20 TL']
    for i, line in enumerate(lines):
        safe = (
            line.replace('\\', '\\\\')
            .replace('(', '\\(')
            .replace(')', '\\)')
        )
        if i == 0:
            stream_cmds.append('/F2 18 Tf')
        elif i in (1, 3):
            stream_cmds.append('/F2 12 Tf')
        else:
            stream_cmds.append('/F1 11 Tf')
        stream_cmds.append(f'({safe}) Tj T*')
    stream_cmds.append('ET')
    stream = '\n'.join(stream_cmds).encode('latin-1')

    objs = [
        b'1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
        b'2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
        b'3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>\nendobj\n',
        b'4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
        b'5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n',
        f'6 0 obj\n<< /Length {len(stream)} >>\nstream\n'.encode('latin-1')
        + stream
        + b'\nendstream\nendobj\n',
    ]

    buf = bytearray(b'%PDF-1.4\n')
    offsets = [0]
    for obj in objs:
        offsets.append(len(buf))
        buf.extend(obj)
    xref_pos = len(buf)
    buf.extend(f'xref\n0 {len(offsets)}\n'.encode('latin-1'))
    buf.extend(b'0000000000 65535 f \n')
    for off in offsets[1:]:
        buf.extend(f'{off:010d} 00000 n \n'.encode('latin-1'))
    buf.extend(
        f'trailer\n<< /Size {len(offsets)} /Root 1 0 R >>\nstartxref\n{xref_pos}\n%%EOF\n'.encode(
            'latin-1'
        )
    )
    with open(pdf_path, 'wb') as f:
        f.write(buf)
    print(f'Wrote placeholder PDF -> {pdf_path} ({len(buf)} bytes)')


write_placeholder_pdf(
    os.path.join(PUB_ASSETS, 'documents', 'surat-keterangan-aktif-dpw-jabar.pdf')
)


# 6. Warm Editorial Placeholder Visuals (1280x800)
def load_font(size: int, bold: bool = False):
    candidates = [
        'C:/Windows/Fonts/segoeuib.ttf' if bold else 'C:/Windows/Fonts/segoeui.ttf',
        'C:/Windows/Fonts/arialbd.ttf' if bold else 'C:/Windows/Fonts/arial.ttf',
    ]
    for path in candidates:
        if os.path.exists(path):
            try:
                return ImageFont.truetype(path, size)
            except OSError:
                pass
    return ImageFont.load_default()


def create_warm_placeholder(
    filename: str, tag: str, title: str, subtitle: str, variant: int = 0
) -> None:
    w, h = 1280, 800
    img = Image.new('RGB', (w, h), (255, 249, 236))
    draw = ImageDraw.Draw(img)

    # Soft cream -> warm amber gradient bands
    for y in range(h):
        t = y / (h - 1)
        r = int(255 - 3 * t)
        g = int(250 - 24 * t)
        b = int(236 - 68 * t)
        draw.line([(0, y), (w, y)], fill=(r, g, b))

    # Architectural soft circles & golden accents
    cx_shift = 220 if variant % 2 == 0 else -220
    draw.ellipse(
        (w // 2 + cx_shift - 320, 60, w // 2 + cx_shift + 320, 700),
        fill=(255, 231, 163),
        outline=(242, 220, 165),
        width=3,
    )
    draw.ellipse(
        (w // 2 - cx_shift - 180, 320, w // 2 - cx_shift + 180, 680),
        fill=(255, 244, 223),
        outline=(255, 181, 46),
        width=2,
    )

    # Subtle architectural columns / dome motif
    base_y = 610
    draw.rectangle((180, base_y, w - 180, base_y + 14), fill=(255, 181, 46))
    num_cols = 7
    col_span = (w - 440) // (num_cols - 1)
    for idx in range(num_cols):
        px = 220 + idx * col_span
        draw.rectangle((px - 10, 370, px + 10, base_y), fill=(242, 220, 165))
    draw.arc((310, 200, 970, 520), start=180, end=360, fill=(255, 138, 0), width=5)

    # Center editorial glass card overlay
    card_box = (160, 230, w - 160, 570)
    draw.rounded_rectangle(
        card_box, radius=28, fill=(255, 252, 247), outline=(242, 220, 165), width=3
    )

    f_tag = load_font(24, bold=True)
    f_title = load_font(44, bold=True)
    f_sub = load_font(26, bold=False)

    # Tag pill
    draw.rounded_rectangle(
        (210, 272, 660, 320), radius=24, fill=(255, 244, 223), outline=(255, 181, 46), width=2
    )
    draw.text((234, 282), tag.upper(), fill=(255, 138, 0), font=f_tag)

    draw.text((210, 348), title, fill=(36, 36, 36), font=f_title)
    draw.text((210, 424), subtitle, fill=(119, 119, 119), font=f_sub)
    draw.text(
        (210, 496),
        'PLACEHOLDER VISUAL — Ganti dengan foto atau video resmi organisasi',
        fill=(255, 138, 0),
        font=f_tag,
    )

    out_path = os.path.join(PUB_ASSETS, 'placeholders', filename)
    img.save(out_path, 'JPEG', quality=88, optimize=True)
    print(f'Generated placeholder -> {out_path}')


placeholders = [
    ('video-poster.jpg', 'Video Profil Organisasi', 'Pemuda Parlemen Indonesia', 'Dewan Pengurus Wilayah Jawa Barat — Slot Video 16:9', 0),
    ('doc-kegiatan-1.jpg', 'Dokumentasi Kegiatan 01', 'Slot Foto Kegiatan Utama', 'Ganti dengan foto resmi kegiatan DPW Jawa Barat', 1),
    ('doc-kegiatan-2.jpg', 'Dokumentasi Kegiatan 02', 'Slot Foto Forum & Diskusi', 'Ganti dengan foto resmi kegiatan DPW Jawa Barat', 2),
    ('doc-kegiatan-3.jpg', 'Dokumentasi Kegiatan 03', 'Slot Foto Konsolidasi', 'Ganti dengan foto resmi kegiatan DPW Jawa Barat', 3),
    ('doc-kegiatan-4.jpg', 'Dokumentasi Kegiatan 04', 'Slot Foto Kolaborasi Daerah', 'Ganti dengan foto resmi kegiatan DPW Jawa Barat', 0),
    ('news-1.jpg', 'Berita Organisasi 01', 'Slot Thumbnail Berita 01', 'Siaran pers dan publikasi resmi DPW Jawa Barat', 1),
    ('news-2.jpg', 'Berita Organisasi 02', 'Slot Thumbnail Berita 02', 'Liputan forum kepemudaan dan parlemen', 2),
    ('news-3.jpg', 'Berita Organisasi 03', 'Slot Thumbnail Berita 03', 'Catatan aspirasi dan agenda kolaborasi', 3),
    ('delegasi-1.jpg', 'Delegasi Jawa Barat 01', 'Konferensi Nasional PPI', 'Slot foto delegasi di Gedung DPD/DPR/MPR RI', 0),
    ('delegasi-2.jpg', 'Delegasi Jawa Barat 02', 'Sidang Pemuda Parlemen', 'Slot foto delegasi di Gedung DPD/DPR/MPR RI', 1),
    ('delegasi-3.jpg', 'Delegasi Jawa Barat 03', 'Dialog Aspirasi Nasional', 'Slot foto delegasi di Gedung DPD/DPR/MPR RI', 2),
    ('delegasi-4.jpg', 'Delegasi Jawa Barat 04', 'Sinergi Lintas Provinsi', 'Slot foto delegasi di Gedung DPD/DPR/MPR RI', 3),
]

for item in placeholders:
    create_warm_placeholder(*item)

# SpotiLove — Undangan Pernikahan Bertema Spotify

Undangan pernikahan digital statis (HTML/CSS/JS murni) bertema tampilan aplikasi
Spotify: player musik, playlist love story, countdown, galeri, kirim hadiah,
dan buku ucapan (RSVP). **Tanpa build, tanpa server, tanpa Workers/Functions** —
100% file statis, jadi bisa langsung di-deploy ke Cloudflare Pages.

## Struktur Folder

```
spotilove/
├── index.html              # halaman utama (single page)
├── _headers                # opsional: header cache untuk Cloudflare Pages
├── assets/
│   ├── css/style.css       # tema dark Spotify
│   ├── js/config.js        # SEMUA DATA UNDANGAN (edit di sini!)
│   ├── js/main.js          # logika (player, countdown, RSVP, dll.)
│   ├── img/                # foto & album art
│   └── audio/song.mp3      # (opsional) lagu latar
└── README.md
```

## Edit Data Undangan

Buka **`assets/js/config.js`** — di situ ada semua: nama pasangan & orang tua,
tanggal & jam akad/resepsi, lokasi + link Google Maps, ayat/quote, playlist
love story, rekening bank / QRIS / alamat kado, dan ucapan contoh.

Lain-lain:
- **Foto**: timpa `assets/img/cover.jpg` (rasio 1:1), `groom.jpg` & `bride.jpg`
  (potret), `memories-1..4.jpg` (galeri 1:1).
- **Lagu**: taruh file bernama `song.mp3` di `assets/audio/` (gunakan file
  berlisensi/royalty-free). Kalau tidak ada, situs otomatis memutar melodi
  piano lembut bawaan (Web Audio API) sehingga player tetap jalan.
- **QRIS**: isi `gift.qrisImage` di config dengan `assets/img/qris.png`.
- **Nama tamu**: bagikan link dengan parameter, misal
  `https://undangan-kalian.pages.dev/?to=Budi%20Santoso` — nama muncul di
  cover undangan dan otomatis mengisi form ucapan.

## Deploy ke Cloudflare Pages (bukan Workers)

### Cara 1 — Drag & Drop (paling cepat, tanpa repo)
1. Buka https://dash.cloudflare.com → **Workers & Pages** → **Create** →
   pilih tab **Pages** → **Upload assets**.
2. Drag & drop seluruh folder ini (atau file zip-nya, isi zip harus langsung
   `index.html` di root).
3. Klik **Deploy** → situs hidup di `https://<nama-proyek>.pages.dev`.

### Cara 2 — Connect Git (auto deploy tiap push)
1. Push folder ini ke repo GitHub/GitLab.
2. Cloudflare Dashboard → **Workers & Pages** → **Create** → **Pages** →
   **Connect to Git** → pilih repo.
3. Isi konfigurasi build:
   - **Framework preset**: `None`
   - **Build command**: *kosongkan*
   - **Build output directory**: `/`
4. **Save and Deploy**. Setiap push ke branch produksi otomatis deploy ulang.

### Cara 3 — Wrangler CLI
```bash
npm install -g wrangler   # atau: npx wrangler
wrangler login
wrangler pages deploy . --project-name=spotilove --branch=main
```

> Catatan: tidak ada folder `functions/` dan tidak ada route Worker, jadi
> Pages menjalankan ini sebagai situs statis murni — persis seperti diminta.

## Kustom Domain

Setelah deploy: **Project → Custom domains → Set up a custom domain**, ikuti
instruksi CNAME. SSL otomatis dari Cloudflare.

## Catatan

- Template ini terinspirasi tampilan aplikasi Spotify dan **tidak berafiliasi
  dengan Spotify AB** — aman untuk dipakai pribadi sebagai undangan digital.
- Ucapan/RSVP tersimpan di perangkat tamu (localStorage) karena situs statis
  tanpa backend. Jika ingin ucapan terpusat di satu database, hubungkan form
  ke layanan seperti Google Form, SheetDB, atau nanti tambahkan Pages
  Functions (itu baru masuk kategori Workers).

/* ============================================================
   SPOTILOVE — KONFIGURASI UNDANGAN
   Ganti semua data di file ini. Tidak perlu sentuh HTML/CSS/JS.
   ============================================================ */

window.SPOTILOVE = {

  /* ---------- DATA MABAR / PASANGAN ---------- */
  couple: {
    groomShort: "Raka",
    brideShort: "Anindya",
    title: "The Wedding Of",                 // judul track di player
    dateLine: "12 . 09 . 2027",               // tampil di bawah nama (artist line)
    albumTitle: "Our Special Playlist",      // teks kecil di cover undangan
    groom: {
      name: "Raka Aditya Pratama, S.T.",
      role: "Putra pertama dari",
      parents: "Bapak Hendra Adiputra & Ibu Sari Wulandari",
      instagram: "rakaaditya",               // username IG tanpa @
    },
    bride: {
      name: "Anindya Putri Maharani, S.Psi.",
      role: "Putri kedua dari",
      parents: "Bapak Bambang Maharani & Ibu Dewi Lestari",
      instagram: "anindyapm",
    },
  },

  /* ---------- TANGGAL PENTING (untuk countdown) ----------
     Format ISO dengan timezone WIB (+07:00) */
  eventDateISO: "2027-09-12T08:00:00+07:00",

  /* ---------- ACARA ---------- */
  akad: {
    label: "Akad Nikah",
    day: "Minggu",
    date: "12 September 2027",
    time: "08.00 - 10.00 WIB",
    venue: "Masjid Al-Ikhlas",
    address: "Jl. Melati Raya No. 21, Yogyakarta",
    mapsUrl: "https://maps.google.com/?q=Masjid+Al-Ikhlas+Yogyakarta",
  },
  resepsi: {
    label: "Resepsi",
    day: "Minggu",
    date: "12 September 2027",
    time: "11.00 - 14.00 WIB",
    venue: "Pendopo Grand Johar",
    address: "Jl. Melati Raya No. 21, Yogyakarta",
    mapsUrl: "https://maps.google.com/?q=Pendopo+Grand+Johar+Yogyakarta",
  },

  /* ---------- AYAT / QUOTE ---------- */
  quote: {
    enabled: true,
    text: "\u201CDi antara tanda-tanda (kebesaran)-Nya ialah bahwa Dia menciptakan pasangan-pasangan untukmu dari (jenis) dirimu sendiri agar kamu merasa tenteram kepadanya. Dia menjadikan di antaramu rasa cinta dan kasih sayang. Sesungguhnya pada yang demikian itu benar-benar terdapat tanda-tanda (kebesaran Allah) bagi kaum yang berpikir.\u201D",
    source: "Q.S. Ar-Rum : 21",
  },

  /* ---------- LOVE STORY (PLAYLIST) ----------
     img: pilih memories-1 .. memories-4 */
  playlist: [
    { no: 1, title: "Pertemuan Kita",        sub: "September 2019 \u00B7 Pertama kali bertemu di kampus", dur: "03:14", img: "assets/img/memories-1.jpg" },
    { no: 2, title: "Jatuh Cinta",           sub: "Februari 2020 \u00B7 Mulai saling terbuka hati",       dur: "03:42", img: "assets/img/memories-2.jpg" },
    { no: 3, title: "Mengikat Cinta",        sub: "Desember 2024 \u00B7 Lamaran di depan kedua orang tua", dur: "04:05", img: "assets/img/memories-3.jpg" },
    { no: 4, title: "Married",               sub: "September 2027 \u00B7 Babak baru: selamanya",           dur: "\u221E", img: "assets/img/memories-4.jpg" },
  ],

  /* ---------- HADIAH / GIFT ---------- */
  gift: {
    banks: [
      { bank: "BCA",      no: "1234567890", an: "Raka Aditya Pratama" },
      { bank: "Mandiri",  no: "9876543210", an: "Anindya Putri Maharani" },
    ],
    // Isi nama file QRIS bila ada, contoh: "assets/img/qris.png".
    // Kalau kosong, kartu QRIS otomatis disembunyikan.
    qrisImage: "",
    qrisAn: "Raka & Anindya",
    address: {
      title: "Kirim Kado Fisik",
      an: "Raka & Anindya",
      text: "Jl. Cempaka Indah No. 9, Condongcatur, Depok, Sleman, Yogyakarta 55283",
    },
  },

  /* ---------- MUSIK ----------
     Taruh file lagu favoritmu di assets/audio/song.mp3 (gunakan file
     legal/royalty-free). Kalau file tidak ada, situs otomatis memutar
     melodi piano lembut bawaan (Web Audio, tanpa file eksternal). */
  song: {
    src: "assets/audio/song.mp3",
    title: "Our Wedding Day",
    artist: "Raka & Anindya",
  },

  /* ---------- UCAPAN CONTOH (muncul di daftar ucapan) ---------- */
  sampleWishes: [
    { name: "Keluarga Besar Wijaya", attend: "hadir", guests: 2, message: "Selamat menempuh hidup baru! Semoga menjadi keluarga yang sakinah, mawaddah, warahmah.", minutesAgo: 96 },
    { name: "Sari & Bagus", attend: "ragu", guests: 2, message: "Insya Allah hadir, doakan jadwal kerja kami lolos ya. Bahagia selalu kalian berdua!", minutesAgo: 45 },
    { name: "Andi Prasetyo", attend: "tidak", guests: 1, message: "Maaf belum bisa hadir, doa terbaik dari jauh. Samawa!", minutesAgo: 12 },
  ],
};

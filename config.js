/* =========================================================
   PENGATURAN TOKO — cukup ubah file ini saja.
   Semua teks, harga, link pembayaran dan nomor WA ada di sini.
   ========================================================= */
window.TOKO = {
  // Tampilkan pita "contoh" selama data masih contoh. Ubah ke false saat toko siap.
  demo: false,

  nama: "Afuna",
  tagline: "Worksheet siap cetak untuk belajar di rumah dan di kelas",
  deskripsi:
    "Worksheet PDF yang rapi dan sesuai kurikulum. Begitu bayar, file langsung bisa diunduh dan dikirim ke WhatsApp Anda.",

  // Nomor WhatsApp penjual, format internasional tanpa + atau 0 di depan
  whatsapp: "6281959142051",
  email: "",
  instagram: "https://instagram.com/nurulizzah.af",

  // Link checkout umum (opsional): halaman toko di Lynk.id / Scalev / platform lain
  linkToko: "https://lynk.id/afuna",

  // Promo dengan hitung mundur. Kosongkan berakhir ("") untuk menyembunyikan.
  promo: {
    teks: "Isi libur semester dengan belajar seru: Paket Lengkap Kelas 1 SD kini Rp59.000, hemat Rp24.000", // contoh lain: "Diskon akhir tahun: pakai kode HEMAT20 untuk potongan 20%" (buat kuponnya dulu di Lynk.id)
    berakhir: "", // contoh: "2026-12-31T23:59:00+07:00"
  },

  // Worksheet gratis untuk mengumpulkan kontak (nomor WA) calon pembeli.
  // Buat produk harga Rp0 di Lynk.id, lalu tempel link-nya di sini.
  gratis: {
    judul: "Ambil 10 halaman worksheet gratis", // kosongkan ("") untuk menyembunyikan bagian ini
    isi: "10 halaman contoh dari Calistung Ceria TK dan Matematika Kelas 1 Semester 2. Klik tombol di bawah, kirim pesannya, dan admin akan mengirim file PDF-nya lewat WhatsApp.",
    viaWa: true, // true = tombol membuka chat WhatsApp untuk meminta file
    produk: "worksheet-gratis", // produk di katalog yang dipakai untuk tombol Lihat isi
    link: "", // isi dengan link produk Rp0 di Lynk.id untuk menampilkan bagian ini
  },

  // Pelacakan iklan (opsional). Isi ID jika punya.
  ga4: "", // contoh: "G-XXXXXXX"
  metaPixel: "", // contoh: "123456789012345"

  kategori: ["Gratis", "Calistung", "Matematika", "Bahasa Inggris", "Sains", "Hijaiyah & Islami", "Paket mini", "Paket hemat"],
  jenjang: ["TK", "SD 1-3", "SD 4-6"],

  // Daftar produk. "checkout" = link pembayaran dari Lynk.id / Scalev / Mayar / Payhip.
  // warna = warna sampul; ikon = salah satu: abc, angka, globe, daun, tumpuk, pensil, bulan, jam
  // checkout kosong ("") = produk tampil sebagai "Segera hadir" dengan tombol "Kabari saya" via WhatsApp.
  // harga 0 = tampil "Gratis".
  // preview = daftar gambar contoh halaman, misalnya ["preview/calistung-tk-1.jpg", "preview/calistung-tk-2.jpg"].
  //           Simpan gambarnya di folder preview. Kosongkan [] jika belum ada; galeri otomatis tersembunyi.
  produk: [
    {
      id: "worksheet-gratis",
      judul: "Worksheet Gratis 10 Halaman",
      kategori: "Gratis",
      jenjang: "TK",
      harga: 0,
      hargaCoret: 0,
      halaman: 12,
      label: "Gratis",
      warna: "#ef4d32",
      ikon: "abc",
      ringkas: "10 halaman contoh dari Calistung Ceria TK dan Matematika Kelas 1 Semester 2. Diminta lewat WhatsApp, gratis.",
      isi: [
        "Huruf, angka dan berhitung (TK)",
        "Suku kata dan mewarnai (TK)",
        "Penjumlahan dan pengurangan (SD 1)",
        "Soal cerita, jam dan bangun datar (SD 1)",
      ],
      viaWa: true, // tombol membuka chat WhatsApp, file dikirim admin
      checkout: "",
      preview: ["preview/worksheet-gratis-1.jpg", "preview/worksheet-gratis-2.jpg", "preview/worksheet-gratis-3.jpg", "preview/worksheet-gratis-4.jpg", "preview/worksheet-gratis-5.jpg", "preview/worksheet-gratis-6.jpg"],
    },
    {
      id: "calistung-tk",
      judul: "Calistung Ceria TK",
      kategori: "Calistung",
      jenjang: "TK",
      harga: 35000,
      hargaCoret: 0,
      halaman: 60,
      label: "Terlaris",
      warna: "#ef4d32",
      ikon: "abc",
      ringkas: "Menebalkan huruf, mengenal angka 1-20, dan membaca suku kata.",
      isi: [
        "20 halaman menebalkan huruf A-Z",
        "15 halaman mengenal angka 1-20",
        "15 halaman suku kata dan kata sederhana",
        "10 halaman mewarnai dan mencocokkan",
      ],
      checkout: "https://lynk.id/afuna/zyxpej0x29g6",
      preview: ["preview/calistung-tk-1.jpg", "preview/calistung-tk-2.jpg", "preview/calistung-tk-3.jpg", "preview/calistung-tk-4.jpg", "preview/calistung-tk-5.jpg"],
    },
    {
      id: "matematika-sd1",
      judul: "Matematika Kelas 1 Semester 2",
      kategori: "Matematika",
      jenjang: "SD 1-3",
      harga: 29000,
      hargaCoret: 0,
      halaman: 48,
      label: "Baru",
      warna: "#1f6feb",
      ikon: "angka",
      ringkas: "Penjumlahan, pengurangan sampai 100, mengenal jam, dan bangun datar.",
      isi: [
        "Penjumlahan dan pengurangan bersusun",
        "Soal cerita bergambar",
        "Membaca jam dan satuan waktu",
        "Bangun datar dan pola",
        "Kunci jawaban di akhir file",
      ],
      checkout: "https://lynk.id/afuna/50eq593zmow8",
      preview: ["preview/matematika-sd1-1.jpg", "preview/matematika-sd1-2.jpg", "preview/matematika-sd1-3.jpg", "preview/matematika-sd1-4.jpg", "preview/matematika-sd1-5.jpg"],
    },
    {
      id: "english-vocab",
      judul: "English Vocabulary Fun",
      kategori: "Bahasa Inggris",
      jenjang: "SD 1-3",
      harga: 29000,
      hargaCoret: 0,
      halaman: 40,
      label: "",
      warna: "#f2a20c",
      ikon: "globe",
      ringkas: "Kosakata sehari-hari dengan gambar: warna, hewan, buah, anggota tubuh.",
      isi: [
        "12 tema kosakata bergambar",
        "Latihan mencocokkan dan menulis",
        "Teka-teki silang sederhana",
        "Kartu kosakata siap gunting",
      ],
      checkout: "https://lynk.id/afuna/gm8qy5vxm01x",
      preview: ["preview/english-vocab-1.jpg", "preview/english-vocab-2.jpg", "preview/english-vocab-3.jpg", "preview/english-vocab-4.jpg", "preview/english-vocab-5.jpg"],
    },
    {
      id: "sains-sd4",
      judul: "Sains Seru Kelas 4-6",
      kategori: "Sains",
      jenjang: "SD 4-6",
      harga: 39000,
      hargaCoret: 0,
      halaman: 52,
      label: "",
      warna: "#2b9a66",
      ikon: "daun",
      ringkas: "Siklus air, rantai makanan, gaya dan energi, dengan eksperimen sederhana.",
      isi: [
        "Ringkasan materi bergambar per bab",
        "Lembar pengamatan eksperimen",
        "Soal pilihan ganda dan isian",
        "Kunci jawaban + bonus sertifikat",
      ],
      checkout: "https://lynk.id/afuna/3kenmr88x6dq",
      preview: ["preview/sains-sd4-1.jpg", "preview/sains-sd4-2.jpg", "preview/sains-sd4-3.jpg", "preview/sains-sd4-4.jpg", "preview/sains-sd4-5.jpg"],
    },
    {
      id: "menulis-halus",
      judul: "Menulis Halus Tegak Bersambung",
      kategori: "Calistung",
      jenjang: "SD 1-3",
      harga: 25000,
      hargaCoret: 0,
      halaman: 36,
      label: "",
      warna: "#8a4fff",
      ikon: "pensil",
      ringkas: "Latihan huruf tegak bersambung dari huruf tunggal sampai kalimat.",
      isi: ["Huruf kecil dan kapital", "Kata dan kalimat pendek", "Garis bantu tiga baris", "Bonus tabel bintang dan sertifikat"],
      checkout: "https://lynk.id/afuna/44epoymq2mqo",
      preview: ["preview/menulis-halus-1.jpg", "preview/menulis-halus-2.jpg", "preview/menulis-halus-3.jpg", "preview/menulis-halus-4.jpg", "preview/menulis-halus-5.jpg"],
    },
    {
      id: "paket-sd1",
      judul: "Paket Lengkap Kelas 1 SD",
      kategori: "Paket hemat",
      jenjang: "SD 1-3",
      harga: 59000,
      hargaCoret: 83000, // total harga satuan: 29.000 + 25.000 + 29.000
      halaman: 184,
      label: "Hemat Rp24.000",
      warna: "#d6336c",
      ikon: "tumpuk",
      ringkas: "Matematika, Menulis Halus dan English dalam satu paket, lebih hemat Rp24.000 dibanding beli satuan.",
      isi: [
        "Matematika Kelas 1 Semester 2",
        "Menulis Halus Tegak Bersambung",
        "English Vocabulary Fun",
      ],
      checkout: "https://lynk.id/afuna/r8kwmrggzrvr",
      preview: ["preview/matematika-sd1-1.jpg", "preview/menulis-halus-1.jpg", "preview/english-vocab-1.jpg", "preview/matematika-sd1-3.jpg", "preview/menulis-halus-3.jpg", "preview/english-vocab-2.jpg"],
    },
    {
      id: "ramadan-ceria",
      judul: "Ramadan Ceria",
      kategori: "Hijaiyah & Islami",
      jenjang: "TK",
      harga: 19000,
      hargaCoret: 0,
      halaman: 20,
      label: "",
      warna: "#0f766e",
      ikon: "bulan",
      ringkas: "20 halaman belajar dan beribadah dengan gembira di bulan Ramadan untuk TK sampai kelas 2 SD, termasuk jurnal ibadah 30 hari.",
      isi: [
        "Kosakata dan menebalkan kata Ramadan",
        "Berhitung, pola dan labirin",
        "Mewarnai dan kartu ucapan Idulfitri",
        "Jurnal ibadah 30 hari + bonus sertifikat",
      ],
      checkout: "",
      preview: ["preview/ramadan-ceria-1.jpg", "preview/ramadan-ceria-2.jpg", "preview/ramadan-ceria-3.jpg", "preview/ramadan-ceria-4.jpg", "preview/ramadan-ceria-5.jpg"],
    },
    {
      id: "hijaiyah-seru",
      judul: "Belajar Hijaiyah Seru",
      kategori: "Hijaiyah & Islami",
      jenjang: "TK",
      harga: 25000,
      hargaCoret: 45000,
      halaman: 30,
      label: "",
      warna: "#7c3aed",
      ikon: "bulan",
      ringkas: "Mengenal, menebalkan dan membaca huruf hijaiyah berharakat, plus doa sehari-hari. Pendamping belajar Iqra untuk TK sampai kelas 2 SD.",
      isi: [
        "Mengenal dan menebalkan huruf hijaiyah",
        "Membaca harakat fathah, kasrah, dhammah",
        "Mencocokkan gambar dengan huruf awal",
        "Doa sehari-hari",
        "Bonus sertifikat",
      ],
      checkout: "https://lynk.id/afuna/e3vpj5jnnwkz",
      preview: ["preview/hijaiyah-seru-1.jpg", "preview/hijaiyah-seru-2.jpg", "preview/hijaiyah-seru-3.jpg", "preview/hijaiyah-seru-4.jpg", "preview/hijaiyah-seru-5.jpg"],
    },
    {
      id: "mini-siap-sekolah",
      judul: "Paket Mini Siap Sekolah",
      kategori: "Paket mini",
      jenjang: "TK",
      harga: 15000,
      hargaCoret: 25000,
      halaman: 20,
      label: "",
      warna: "#f97316",
      ikon: "pensil",
      ringkas: "20 halaman latihan persiapan masuk SD untuk TK B sampai kelas 1.",
      isi: [
        "Menebalkan garis, huruf vokal dan angka 1–10",
        "Menulis nama sendiri, huruf awal dan suku kata",
        "Berhitung, lebih banyak/sedikit dan penjumlahan bergambar",
        "Bentuk, warna, pola dan labirin",
        "Menggunting dan menempel, plus sertifikat Siap Sekolah",
      ],
      checkout: "https://lynk.id/afuna/x3xlvg3x70z7",
      preview: ["preview/mini-siap-sekolah-1.jpg", "preview/mini-siap-sekolah-2.jpg", "preview/mini-siap-sekolah-3.jpg", "preview/mini-siap-sekolah-4.jpg", "preview/mini-siap-sekolah-5.jpg"],
    },
  ],

  // Testimoni ASLI dari pembeli. Bagian ini tersembunyi selama daftarnya kosong.
  // Contoh: { nama: "Bu Sari", peran: "Guru SD, Bogor", teks: "Anak-anak suka sekali..." }
  testimoni: [],

  faq: [
    ["Bagaimana cara saya menerima file?", "Begitu pembayaran berhasil, tombol unduh langsung muncul di layar. Dalam hitungan detik, link file juga dikirim otomatis ke nomor WhatsApp yang Anda isi saat checkout, jadi bisa diunduh lagi kapan saja. Tidak perlu buka email."],
    ["Metode pembayaran apa saja yang tersedia?", "QRIS (bisa dibayar dari semua e-wallet dan m-banking), e-wallet, dan transfer bank. Pilihan lengkapnya tampil di halaman pembayaran."],
    ["Pesan WhatsApp belum masuk, bagaimana?", "Pastikan nomor yang diisi saat checkout aktif di WhatsApp. Jika tetap belum masuk, chat admin lewat tombol WhatsApp dengan bukti bayar dan file akan dikirim ulang."],
    ["Boleh dicetak berkali-kali?", "Boleh, untuk pemakaian pribadi atau di kelas Anda sendiri. File tidak boleh dijual ulang atau dibagikan."],
    ["Ukuran kertasnya apa?", "Semua worksheet dibuat untuk kertas A4, jadi wajib dicetak di A4. Jangan pakai F4/folio atau Letter karena tata letaknya bisa bergeser. Saat mencetak, pilih ukuran kertas A4 dan skala 100% (Actual size), bukan Fit to page. Bisa dicetak hitam putih maupun berwarna."],
  ],
};

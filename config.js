// config.js — SATU objek INVITATION.
// Semua yang bisa diganti tanpa menyentuh index.html ada di sini:
// nama dan panggilan mempelai, data orang tua dan alamat, acara (tanggal, jam,
// lokasi, tautan Maps), rekening, nomor WA, teks salam dan ayat, daftar foto,
// file musik, dan volume awal musik.
//
// Tautan Maps (terverifikasi 5 Des 2026):
// - Akad: tautan pendek asli dari halaman undangan, HIDUP, mengarah ke
//   Koneng No.45 RT.02/RW.06, Indihiang (sesuai alamat Akad).
// - Tasyakuran: tautan pendek aslinya MATI (Firebase "Dynamic Link Not Found",
//   dicek 5 Des 2026 13:42 WIB) — diganti URL pencarian Google Maps untuk
//   alamat Tasyakuran. Bila pemilik punya tautan yang benar, ganti di sini.

window.INVITATION = {
  couple: {
    groom: {
      nickname: "Oif",
      fullName: "Tanto Hermawan",
      order: "Putra Pertama",
      parents: "Bapak Iim Herliana & Ibu Weni Warlina, S.Pd.Aud",
      address: "Kp. Pangukusan RT 001 RW 004, Ds. Parung, Kec. Cibalong, Kab. Tasikmalaya",
      photo: "assets/photos/groom.webp"
    },
    bride: {
      nickname: "Mira",
      fullName: "Mira Tamara",
      order: "Putri Pertama",
      parents: "Bapak Iwan Gunawan & Ibu Ai Rima Mulyani",
      address: "Kp. Koneng RT 02 RW 06, Kel. Indihiang, Kec. Indihiang, Kota Tasikmalaya",
      photo: "assets/photos/bride.webp"
    }
  },

  events: {
    // Hitung mundur menuju awal Akad.
    countdownTarget: "2026-12-13T08:00:00+07:00",
    akad: {
      title: "Akad Nikah",
      date: "Minggu, 13 Desember 2026",
      time: "Pukul 08:00 WIB - 13:00 WIB",
      place: "Kediaman Mempelai Wanita",
      address: "Kp. Koneng RT 02 RW 06, Kel. Indihiang, Kec. Indihiang, Kota Tasikmalaya",
      maps: "https://maps.app.goo.gl/n8bMAmQnFqfHQwkMA"
    },
    tasyakuran: {
      title: "Tasyakuran Di Kediaman Pria",
      date: "Jumat, 11 Desember 2026",
      time: "Pukul 09:00 WIB Sampai Selesai",
      place: "Kediaman Mempelai Pria",
      address: "Kp. Pangukusan RT 001 RW 004, Ds. Parung, Kec. Cibalong, Kab. Tasikmalaya",
      maps: "https://www.google.com/maps/search/?api=1&query=Kp.+Pangukusan+RT+001+RW+004%2C+Ds.+Parung%2C+Kec.+Cibalong%2C+Kab.+Tasikmalaya"
    }
  },

  gift: {
    bank: "BRI",
    account: "436001007029530",
    holder: "Weni Warlina"
  },

  wa: {
    // Nomor WhatsApp mempelai untuk konfirmasi kehadiran.
    // Format: 628xxx (tanpa +). PLACEHOLDER — nomor akan diberikan pemilik.
    // Selama kosong, tombol konfirmasi menampilkan pesan bahwa nomor belum tersedia.
    mempelai: ""
  },

  texts: {
    greetingArabic: "السَّلاَمُ عَلَيْكُمْ وَرَحْمَةُ اللهِ وَبَرَكَاتُهُ",
    greeting: "Atas Berkah dan Rahmat Allah Subhanallahu Wa Ta'ala. Tanpa mengurangi rasa hormat. Kami mengundang Bapak/Ibu/Saudara/i, Untuk Menghadiri Acara Pernikahan Kami:",
    verseArabic: "وَمِنْ اٰيٰتِهٖٓ اَنْ خَلَقَ لَكُمْ مِّنْ اَنْفُسِكُمْ اَزْوَاجًا لِّتَسْكُنُوْٓا اِلَيْهَا وَجَعَلَ بَيْنَكُمْ مَّوَدَّةً وَّرَحْمَةًۗ اِنَّ فِيْ ذٰلِكَ لَاٰيٰتٍ لِّقَوْمٍ يَّتَفَكَّرُوْنَ",
    verseTranslation: "“Di antara tanda-tanda (kebesaran)-Nya ialah bahwa Dia menciptakan pasangan-pasangan untukmu dari (jenis) dirimu sendiri agar kamu merasa tenteram kepadanya. Dia menjadikan di antaramu rasa cinta dan kasih sayang. Sesungguhnya pada yang demikian itu benar-benar terdapat tanda-tanda (kebesaran Allah) bagi kaum yang berpikir.”",
    verseRef: "- Ar-Rum · Ayat 21 -",
    giftIntro: "Doa restu Bapak/Ibu sekalian merupakan karunia yang sangat berarti bagi kami. Dan jika memberi merupakan ungkapan tanda kasih, Bapak/Ibu dapat memberi kado secara cashless. Terima kasih.",
    giftPhysical: "Klik tombol dibawah untuk titip kado fisik ke acara:",
    closing: "Merupakan Suatu Kebahagiaan dan Kehormatan bagi Kami, Apabila Bapak/Ibu/Saudara/i, Berkenan Hadir di Acara Pernikahan Kami. Atas Kehadiran dan Do'a Restu, Kami Ucapkan Terima Kasih.",
    closingSalam: "Wassalamu'alaikum Warahmatullahi Wabarakatuh",
    // Pop-up "Tips Tampilan Terbaik" — teks berotasi tiap muat ulang.
    tips: [
      "Untuk tampilan yang lebih baik, gunakan browser Chrome di HP.",
      "Untuk tampilan undangan yang lebih maksimal, silakan matikan mode gelap (Dark Mode) di browser Anda. Terima Kasih 😊"
    ],
    loading: "Untuk tampilan terbaik gunakan Google Chrome dan matikan mode gelap"
  },

  photos: {
    cover: "assets/photos/cover.webp",
    hero: "assets/photos/hero.webp",
    // Urutan galeri sama dengan aslinya: 2 pertama lebar penuh, sisanya grid 2 kolom.
    gallery: [
      "assets/photos/bride.webp",
      "assets/photos/groom.webp",
      "assets/photos/gallery-01.webp",
      "assets/photos/gallery-02.webp",
      "assets/photos/gallery-03.webp",
      "assets/photos/hero.webp",
      "assets/photos/cover.webp"
    ]
  },

  music: {
    file: "assets/music/music.mp3",
    volume: 0.5,
    credit: "Musik: Johann Pachelbel — Canon in D (P 37, 1694), CC BY 4.0"
  },

  site: {
    title: "Undangan Acara The Wedding Of Oif & Mira",
    // og:image WAJIB URL absolut (audit). URL GitHub Pages repo ini.
    ogImage: "https://primit1v0.github.io/undangan-oif-mira/assets/photos/hero.webp"
  }
};

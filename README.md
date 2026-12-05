# Undangan Oif & Mira

Undangan pernikahan digital Oif & Mira — tulis ulang dari
halaman undangan aslinya (tema "customs-anime"), mobile-only.

> Repo ini **publik** — undangan ini memang dibagikan lewat tautan. (Sebelumnya
> private sesaat karena memuat data sensitif: alamat lengkap kedua keluarga dan
> nomor rekening. Jangan sebar tautan repo ke sembarang orang bila data itu tidak
> boleh tersebar.)

## Struktur

```
index.html                  Satu file: struktur + CSS + JS (membaca config.js)
config.js                   SATU objek INVITATION — semua data yang bisa diganti
assets/
  photos/                   cover.webp, hero.webp, groom.webp, bride.webp,
                            gallery-01.webp, gallery-02.webp, gallery-03.webp
  music/                    music.mp3
  ornaments/                ornament-arch.svg, ornament-twig.svg,
                            ornament-grass.svg, ornament-palace.svg
```

Semua foto dan musik dimuat dari `assets/` di repo ini — tidak ada URL platform aslinya di kode mana pun.

## Cara kustom

### Ganti foto

Letakkan file baru di `assets/photos/` (webp, lebar maks 1080px), lalu ubah
daftarnya di `config.js` → `photos`:

- `photos.cover` — foto sampul (bingkai arch di cover)
- `photos.hero` — foto hero (bingkai arch setelah cover dibuka)
- `photos.groom` / `photos.bride` — foto mempelai (blok Oif / Mira)
- `photos.gallery` — daftar foto galeri, urut tampil (2 pertama lebar penuh,
  sisanya grid 2 kolom)

Foto yang tidak ada (file dihapus / nama salah) tidak merusak tata letak —
elemennya disembunyikan otomatis.

### Ganti musik

Ganti file `assets/music/music.mp3` (atau ubah `music.file` di `config.js`),
lalu atur `music.volume` (0–1, awal 0.5). Musik mulai saat tamu menekan
"Buka Undangan"; tombol musik ada di nav bawah (ikon ke-5). Bila file musik
tidak ada, tombol musik disembunyikan tanpa error.

Musik bawaan: Johann Pachelbel — Canon in D (P 37, 1694), lisensi
CC BY 4.0. Kredit tercantum di kaki halaman.

### Ubah data lewat config.js

Semua yang bisa diganti ada di satu objek `INVITATION` di `config.js` — tanpa
menyentuh `index.html`:

- Nama dan panggilan mempelai, data orang tua dan alamat (`couple`)
- Acara: tanggal, jam, lokasi, tautan Maps (`events`) — hitung mundur mengikuti
  `events.countdownTarget`
- Rekening (`gift`), nomor WhatsApp mempelai (`wa.mempelai` — placeholder kosong;
  isi nomor format `628xxx` tanpa `+` supaya tombol konfirmasi WA jalan)
- Teks salam dan ayat (`texts`), daftar foto (`photos`), file musik dan volume
  (`music`)

Nama tamu diambil dari parameter URL `?to=` (contoh:
`.../undangan-oif-mira/?to=Budi`), ditampilkan dengan `textContent`
(aman dari injeksi HTML).

### Pasang di GitHub Pages

1. Buka **Settings → Pages** di repo ini.
2. **Build and deployment → Source**: pilih **Deploy from a branch**.
3. **Branch**: pilih `main`, folder `/ (root)`, lalu **Save**.
4. Undangan bisa dibuka di `https://primit1v0.github.io/undangan-oif-mira/`
   (dan dibagikan dengan `?to=Nama Tamu` di ujung URL).

## Perilaku

- Pop-up "Tips Tampilan Terbaik" (teks berotasi) + animasi loading saat muat awal.
- Cover: "Oif & Mira", "Kepada <nama tamu>", tombol "Buka Undangan" — setelah
  dibuka, musik putar otomatis dan halaman menggulir ke hero.
- Hitung mundur ke awal Akad (Minggu, 13 Des 2026 08:00 WIB) + tombol
  "Save To Calendar" (unduh file .ics).
- RSVP ("Kehadiran") tersimpan di `localStorage` peramban tamu (tanpa server):
  nama, ucapan, kehadiran; penghitung ucapan dan daftar ucapan ikut terhitung.
- "Konfirmasi Kehadiran Ke Mempelai" di penutup membuka WhatsApp ke nomor di
  `wa.mempelai` (placeholder — nomor akan diberikan pemilik).
- "Pilih Kado Fisik" membuka modal info saja (tanpa pembayaran, tanpa Jastio).
- Lightbox galeri: tombol ×, panah ◀ ▶, tombol Download, dan geser ke atas
  untuk menutup.
- Menghormati `prefers-reduced-motion` (animasi dimatikan bila sistem tamu
  memintanya).

## Catatan

- Tulis ulang ini dibuat di branch `samakan-indoinvite` (PR ke `main`) dengan
  patokan teardown visual halaman asli — lihat
  `~/workspace/research/undangan-samakan-indoinvite-teardown-visual-2026-12-05.md`
  (bukan bagian repo). Daftar selisih yang tersisa ada di badan PR.
- Foto-foto adalah foto asli pasangan (ada watermark fotografer "seero.").
- Ucapan seed dari platform aslinya dan semua branding platform (footer,
  tautan media, Jastio, stiker) sudah dihapus.

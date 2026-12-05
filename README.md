# Undangan Oif & Mira

Tulis ulang (mobile-only) undangan pernikahan digital "The Wedding Of Oif & Mira"
dari https://indoinvite.com/s/1639971/undangan/ — sebagai situs statis tanpa backend.

Repo ini **publik** — undangan ini memang dibagikan lewat tautan. (Sebelumnya private sesaat karena memuat data sensitif: alamat lengkap kedua keluarga dan nomor rekening. Jangan sebar tautan repo ke sembarang orang bila data itu tidak boleh tersebar.)

## Cara membuka

Buka `index.html` di browser HP, atau sajikan folder ini dengan server statis apa pun
(mis. `python3 -m http.server`). Tidak butuh build step.

## Struktur

```
index.html          — seluruh halaman + CSS + JS (satu file)
assets/
  galery_*.jpg      — 5 foto galeri (dari halaman IndoInvite asli)
  galery_*.webp     — 2 foto galeri (dari halaman IndoInvite asli)
  music.mp3         — musik latar (lihat atribusi di bawah)
```

## Isi halaman

Cover ("Buka Undangan") → hero + hitung mundur ke Akad 13 Des 2026 08:00 WIB →
salam + QS Ar-Rum ayat 21 → mempelai (Oif/Tanto Hermawan & Mira/Mira Tamara) →
Save The Date (Akad 13 Des 2026 + Tasyakuran 11 Des 2026, lengkap dengan tautan Maps)
→ galeri 7 foto + lightbox → kado (BRI a.n. Weni Warlina, tombol salin nomor) →
RSVP/kehadiran + ucapan → penutup. Navigasi bawah sticky + tombol musik mengambang.

## Catatan teknis

- **Mobile-only:** layout kolom tunggal maks. 430 px, sesuai keputusan pemilik repo.
- **RSVP tanpa server:** konfirmasi kehadiran dan ucapan tersimpan di `localStorage`
  browser masing-masing tamu (bukan database bersama). Cocok untuk dibagikan sebagai
  halaman statis; bila butuh RSVP terpusat, sambungkan form ke backend/formspree.
- **Save To Calendar:** tombol mengunduh file `.ics` untuk Akad (13 Des 2026,
  08:00–13:00 WIB).
- **Bug asli yang tidak ditiru:** pop-up konfirmasi kehadiran di situs asli tidak bisa
  ditutup; di sini bottom-sheet bisa ditutup (tombol X / klik latar / Escape).

## Atribusi

- Foto galeri: foto pribadi pasangan, diambil dari halaman undangan IndoInvite asli.
- Musik latar: "Johann Pachelbel Canon P 37 1694.mp3" dari Wikimedia Commons,
  lisensi **CC BY 4.0** (komposisi Pachelbel, domain publik). Ganti dengan file
  `assets/music.mp3` lain bila ingin lagu berbeda.
- Font: Great Vibes, Cormorant Garamond, Jost (Google Fonts).

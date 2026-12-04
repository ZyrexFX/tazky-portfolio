# Portofolio Tazky Ferliansyah

Satu halaman portofolio untuk Tazky Ferliansyah (`ZyrexFX`), dibangun dengan Next.js App Router, TypeScript, dan Tailwind CSS v4.

Halaman ini adalah fondasi awal. Proyek GitHub yang tampil dipilih manual, bukan mengambil semua repositori publik. Satu proyek dengan repo privat ditampilkan sebagai showcase website, bukan kartu repo.

## Menjalankan

```bash
npm install
npm run dev
```

Buka `http://localhost:3000`.

Perintah lain:

```bash
npm run typecheck
npm run build
npm start
```

## Menambah proyek pilihan

Semua kurasi ada di `src/data/site.ts`, pada array `featuredRepos`.

```ts
{
  repo: "nama-repo",
  tags: ["Kategori", "Teknologi"],
  liveUrl: "https://contoh.com", // opsional
  description: "Deskripsi singkat", // opsional, menimpa deskripsi GitHub
  preview: { // opsional, thumbnail kecil di kiri judul
    src: "/previews/nama-repo.webp",
    width: 640,
    height: 400,
    alt: "Deskripsi isi screenshot"
  },
  fallback: {
    name: "nama-repo",
    description: "Deskripsi cadangan",
    url: "https://github.com/ZyrexFX/nama-repo",
    homepage: null,
    language: "TypeScript",
    license: "MIT",
    pushedAt: "2026-11-23T12:24:31Z",
    topics: []
  }
}
```

Cara kerjanya:

1. Hanya `repo` yang terdaftar di `featuredRepos` yang diambil dari GitHub API.
2. Metadata diperbarui paling cepat setiap satu jam (`revalidate`).
3. Jika API gagal, halaman memakai data `fallback` dan menampilkan catatan bahwa data sedang memakai salinan tersimpan.
4. Jika daftar kosong, halaman menampilkan empty state yang mengarah ke GitHub.

Repo yang punya situs live bisa diberi `preview`: screenshot 1440×900 yang disimpan sebagai WebP 640×400 di `public/previews/`. Thumbnail ini tampil kecil di kiri judul dan deskripsi, bukan showcase besar, dan menaut ke situs live.

Untuk menaikkan batas rate limit GitHub API, set `GITHUB_TOKEN` (personal access token tanpa scope khusus) di environment. Tanpa token, batasnya 60 permintaan per jam per IP.

## Showcase website

Proyek yang reponya privat tidak bisa memakai `featuredRepos`. Untuk itu ada objek `showcase` di `src/data/site.ts`: nama, URL live, deskripsi, tag, catatan repo privat, dan dua gambar (desktop + ponsel) di `public/showcase/`.

1. Ambil screenshot situs pada lebar desktop (1440px) dan ponsel (390px).
2. Simpan sebagai WebP di `public/showcase/`.
3. Perbarui `src` dan ukuran `width`/`height` di `showcase` agar rasio gambar tetap benar.
4. Bagian Work menampilkan screenshot dalam bingkai peramban, tautan ke situs live, dan catatan bahwa reponya privat.

Saat ini showcase diisi oleh `ruangGheva` (<https://ruanggheva.site>).

## Struktur

```text
src/
  app/
    layout.tsx       Metadata, font, header, footer
    page.tsx         Hero, tentang, kontak
    globals.css      Token warna Tailwind, parallax, skeleton, fokus
  components/
    projects.tsx     Showcase website, daftar proyek, loading, error, empty state
    depth-scene.tsx  Akuarium interaktif di hero (kursor, gulir, klik untuk memberi makan)
    parallax-backdrop.tsx
    depth-rail.tsx   Navigasi progres di sisi kiri (desktop)
    site-header.tsx
    site-footer.tsx
  data/site.ts       Profil, showcase, dan daftar repo pilihan
  lib/github.ts      Pengambilan dan normalisasi data GitHub
public/
  contours-*.svg     Lapisan garis kontur untuk parallax
  previews/          Thumbnail kecil proyek (WebP 640×400)
  showcase/          Screenshot situs untuk showcase (WebP)
```

## Arah desain

- **Palet**: `#131B2B` (latar), `#2F4A63` dan `#5B91A3` (struktur dan air), `#FF4D4D` (aksen teks, underline, focus), `#C62828` (isi tombol, hover `#B91C1C`), `#A9C6CF` dan `#E9F2F0` (teks). Tombol memakai teks `#E9F2F0` di atas merah tua supaya tidak nyaru.
- **Tipografi**: DM Sans untuk teks dan antarmuka, Newsreader untuk nama, judul, dan aksen italic. Pasangan ini memberi karakter editorial yang tenang dan tidak memakai font bawaan template developer.
- **Parallax**: tiga lapisan kontur bergerak dengan kecepatan berbeda di hero. Garis kontur adalah motif identitas, bukan hiasan acak, dan berhenti saat `prefers-reduced-motion` aktif.
- **Scene interaktif**: akuarium garis di samping nama. Empat jenis ikan berenang di dalam batas yang tidak digambar (ikan kecil, angelfish bersirip tinggi, belut bergelombang, dan ikan buntal), kursor membuat ikan menghindar, gulir menggeser lapisan, dan klik di dalam akuarium menebar pakan. Klik ikan buntal membuatnya mengembang dan menebar duri selama beberapa detik, lalu mengempis lagi. Tombol `Feed` menjadi jalur keyboard, tombol `Pause` menghentikan animasi latar, dan gerak ambient berhenti saat `prefers-reduced-motion` aktif.
- **Navigasi**: underline pada navbar mengikuti bagian aktif dan bergerak halus saat berpindah bagian, baik di desktop maupun menu seluler.
- **Scrollbar**: ramping 6px, tanpa tombol panah atas dan bawah, dengan thumb yang menyala saat disentuh.
- **Ritme**: bagian proyek dibuka dengan showcase website berbingkai peramban, lalu daftar editorial bernomor untuk repo publik. Bagian tentang asimetris dengan angka besar, bagian kontak menyatu dengan latar gelap. Tidak ada tiga kartu fitur atau statistik palsu.
- **Bahasa**: seluruh isi halaman memakai bahasa Inggris dengan nada santai namun tetap rapi. Kode dan dokumentasi tetap memakai bahasa Indonesia.
- **Dial**: ENERGY 2 / RHYTHM 3 / MOTION 3.
- **Data**: hanya fakta dari profil GitHub dan repositori yang dipilih. Tidak ada testimoni, angka pengguna, atau klaim sertifikasi.

## Catatan

- Kontak memakai `mailto:tazky.ferliansyah21@gmail.com` dan profil GitHub. Email muncul sebagai tombol aksen di bagian kontak, ikon surat di header, dan tautan di footer. Ubah di `src/data/site.ts` bila berubah.
- `src/app/icon.svg` adalah monogram sementara `TF`. Ganti dengan logo final saat sudah siap.
- `public/og.png` (1200×630) dipakai untuk `og:image` dan `twitter:image`, jadi tautan yang dibagikan ke WhatsApp atau media sosial punya thumbnail. Ganti file ini kalau nama, gelar, atau ringkasan berubah.
- `src/data/site.ts` menyimpan tahun di footer. Perbarui saat tahun berganti atau ubah menjadi nilai dinamis.
- Agar hasil build lebih tahan terhadap perubahan API, isi `fallback` dengan metadata terakhir yang valid.
- Nama tampilan, logo `Tazky.F`, dan nama depan/belakang diambil dari `site` di `src/data/site.ts`.

## Deploy

- Produksi: <https://tazky-portfolio.vercel.app>
- Repositori: <https://github.com/ZyrexFX/tazky-portfolio>
- Proyek Vercel `tazky-portfolio` sudah terhubung ke repositori, jadi setiap push ke `main` otomatis membuat deployment produksi baru.
- `GITHUB_TOKEN` bersifat opsional. Tanpa token, API GitHub tetap dipanggil tanpa autentikasi dan bagian proyek memakai data `fallback` bila kena batas.
- Tidak ada database atau layanan lain yang dibutuhkan.

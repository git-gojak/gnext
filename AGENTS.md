<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# AGENTS.md — gnext

Panduan untuk agen AI yang mengerjakan repo ini.

## Proyek
gnext = percobaan menulis ulang GoJak TechOps (inventaris dan maintenance komputer/printer) pakai Next.js, sebagai alternatif dari GLaravel (repo `git-gojak/gstack`, Laravel, sudah jalan) dan GRust (repo `git-gojak/grust`, Rust, sedang ditunda).
Stack: Next.js (App Router, React, TypeScript), Tailwind CSS v4, shadcn/ui (ditulis tangan — lihat catatan di bawah), Lucide, Neon (Postgres + Neon Auth lewat HTTP), deploy Vercel.

## Aturan wajib
1. Repo `git-gojak/gojak` dan database Neon project `gojak` (legacy) **hanya dibaca**, tidak pernah disentuh dari proyek ini.
2. Database Neon `gojak-next` dipakai **bersama** GLaravel (dan GRust). Jangan menjalankan migrasi skema (ubah/tambah/hapus tabel atau kolom) dari sini tanpa izin pemilik. Baca/tulis baris data lewat tabel yang sudah ada tidak masalah.
3. Sebagian aturan bisnis (audit log, jadwal maintenance otomatis, riwayat maintenance append-only, masa pakai printer) sudah ditegakkan lewat trigger Postgres di skema `app_private` (lihat `docs/PRD.md` GRust bagian 5 sebagai acuan). Jangan menduplikasi logika itu di kode; percaya pada database.
4. Jangan menulis rahasia (connection string, dll) ke kode atau commit. Pakai `.env.local` (gitignored); perbarui `.env.example` kalau ada variabel baru. Environment variable produksi diisi lewat dashboard Vercel.
5. Query database lewat driver resmi (`@neondatabase/serverless` atau serupa) dengan parameter terikat. Jangan pernah menyusun SQL dari string input pengguna.
6. Penyamaran data publik (lihat `gstack/docs/PRD.md` bagian 6 untuk aturannya — serial, nama komputer, nama pengguna) dilakukan di server (Route Handler/Server Action), bukan dikirim mentah ke publik.
7. Jangan `DROP`, `TRUNCATE`, atau perintah merusak lain pada database `gojak-next` tanpa izin eksplisit pemilik.
8. Kalau perilaku yang mau ditiru dari GLaravel tidak jelas atau tidak ada di PRD, baca kode GLaravel yang relevan di repo `gstack` sebagai acuan — jangan menebak sendiri aturan bisnisnya.
9. `ui.shadcn.com` diblokir di sandbox ini. Komponen `src/components/ui/*` ditulis tangan mengikuti pola shadcn/ui gaya "new-york" (lihat `components.json`), bukan hasil `shadcn add`. Kalau menambah komponen baru, tulis tangan dengan pola yang sama (CVA untuk varian, `cn()` dari `@/lib/utils`, alias `@/components/ui`).
10. Proses kerja: kerjakan dan uji dulu di GitHub (CI `tes.yml`: lint + build) dan dicoba sendiri secara lokal/sandbox (`npm run build`, `npm run lint`, dan screenshot bila perlu) sebelum dikirim ke Vercel. Kirim ke Vercel sekali per kumpulan fitur yang sudah solid, bukan setiap langkah kecil.

## Struktur
```text
src/
  app/              route (App Router): page.tsx, layout.tsx, route handler
  components/ui/    komponen shadcn/ui yang ditulis tangan
  lib/              utilitas (cn, klien Neon, dll — akan ditambah)
.github/workflows/
  tes.yml                 CI: npm ci, lint, build
  jalankan-perintah.yml   jalankan perintah apa pun di CI (internet penuh) lalu commit+push hasilnya — hanya dipakai kalau pemilik minta lagi secara eksplisit
components.json     konfigurasi gaya shadcn/ui (new-york, neutral, lucide)
```

## Perintah
```bash
npm install
cp .env.example .env.local   # isi DATABASE_URL, NEON_AUTH_BASE_URL, dst.
npm run dev
npm run build
npm run lint
```

## Konvensi
- Teks antarmuka: Bahasa Indonesia.
- Zona waktu `Asia/Jakarta`.
- Warna hanya lewat token tema di `src/app/globals.css` (`--primary`, `--success`, `--warning`, `--destructive`, dst.), bukan warna Tailwind mentah. Setiap tampilan harus benar di dark dan light (toggle class `.dark`), di layar 360 px dan desktop.
- Ikon: Lucide.

## Alur kerja
1. Satu fitur = satu branch = satu PR kecil.
2. Sebelum selesai: `npm run lint`, `npm run build` harus hijau; cek dark/light di layar HP (screenshot kalau perlu).
3. Laporkan apa yang berubah, apa yang diuji, dan apa yang belum.
4. Pemilik proyek pemula dan sering memakai HP: jelaskan dalam Bahasa Indonesia sederhana, langkah demi langkah.

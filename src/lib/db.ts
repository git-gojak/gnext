import { neon, type NeonQueryFunction } from "@neondatabase/serverless";

/**
 * Klien database lewat driver HTTP Neon (bukan koneksi TCP biasa) —
 * dipakai supaya bisa jalan di lingkungan mana pun yang hanya bisa
 * memanggil lewat HTTPS (termasuk fungsi serverless Vercel dan sandbox
 * pengembangan ini).
 *
 * `DATABASE_URL` wajib ada di .env.local (lihat .env.example). Dibuat
 * malas (lazy) supaya `npm run build` tidak gagal walau variabel itu
 * belum diisi di CI — baru dibutuhkan saat halaman benar-benar
 * dibuka (lihat `export const dynamic = "force-dynamic"` di halaman
 * yang memakainya).
 *
 * Jangan jalankan migrasi skema lewat ini — lihat AGENTS.md aturan #2
 * dan #3 (aturan bisnis sudah ditegakkan lewat trigger di database).
 */
let klien: NeonQueryFunction<false, false> | null = null;

export function sql(strings: TemplateStringsArray, ...values: unknown[]) {
  if (!klien) {
    const url = process.env.DATABASE_URL;
    if (!url) {
      throw new Error(
        "DATABASE_URL belum diisi. Salin .env.example ke .env.local dan isi nilainya."
      );
    }
    klien = neon(url);
  }
  return klien(strings, ...values);
}

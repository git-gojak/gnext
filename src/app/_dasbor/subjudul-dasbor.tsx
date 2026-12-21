import { connection } from "next/server";

const formatTanggalHariIni = new Intl.DateTimeFormat("id-ID", {
  day: "numeric",
  month: "long",
  year: "numeric",
});

/**
 * Tanggal hari ini berubah tiap hari, jadi dirender saat diminta
 * (bukan di-prapaketkan statis) — `connection()` menandai ini ke
 * Next.js. Dibungkus Suspense di halaman pemanggil.
 */
export async function SubjudulDasbor() {
  await connection();
  return (
    <>Ringkasan inventaris & maintenance — {formatTanggalHariIni.format(new Date())}</>
  );
}

export function SubjudulDasborSkeleton() {
  return <>Ringkasan inventaris & maintenance</>;
}

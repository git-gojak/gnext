import { connection } from "next/server";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ambilStatistik } from "@/lib/data/dasbor";

export async function KartuStatistik() {
  // Data selalu baru per permintaan — jangan di-prapaketkan statis
  // (lihat catatan yang sama di subjudul-dasbor.tsx).
  await connection();
  const statistik = await ambilStatistik();

  const kartu = [
    {
      label: "Total Komputer",
      nilai: statistik.totalKomputer,
      ket: `${statistik.komputerArsip} diarsipkan`,
    },
    {
      label: "Total Printer",
      nilai: statistik.totalPrinter,
      ket: `${statistik.printerArsip} diarsipkan`,
    },
    {
      label: "Maintenance Bulan Ini",
      nilai: statistik.maintenanceBulanIni,
      ket: "Perawatan + Perbaikan",
    },
    {
      label: "Perolehan Tahun Ini",
      nilai: statistik.perolehanTahunIni,
      ket: `Unit baru ${new Date().getFullYear()}`,
    },
  ];

  return (
    <>
      {kartu.map((k) => (
        <Card key={k.label} className="gap-2 py-4 sm:py-5">
          <CardHeader className="px-4 sm:px-5">
            <CardTitle className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              {k.label}
            </CardTitle>
          </CardHeader>
          <CardContent className="px-4 sm:px-5">
            <div className="text-2xl font-bold sm:text-3xl">{k.nilai}</div>
            <p className="mt-1 text-xs text-muted-foreground">{k.ket}</p>
          </CardContent>
        </Card>
      ))}
    </>
  );
}

export function KartuStatistikSkeleton() {
  return (
    <>
      {Array.from({ length: 4 }).map((_, i) => (
        <Card key={i} className="gap-2 py-4 sm:py-5">
          <CardHeader className="px-4 sm:px-5">
            <div className="h-3 w-24 animate-pulse rounded bg-muted" />
          </CardHeader>
          <CardContent className="px-4 sm:px-5">
            <div className="h-7 w-14 animate-pulse rounded bg-muted" />
            <div className="mt-2 h-3 w-20 animate-pulse rounded bg-muted" />
          </CardContent>
        </Card>
      ))}
    </>
  );
}

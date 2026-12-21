import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { connection } from "next/server";

import { ambilAktivitasTerbaru } from "@/lib/data/dasbor";

export async function AktivitasTerbaru() {
  await connection();
  const aktivitas = await ambilAktivitasTerbaru();

  return (
    <Card className="py-5">
      <CardHeader className="px-5">
        <CardTitle className="text-sm">Aktivitas Terbaru</CardTitle>
      </CardHeader>
      <CardContent className="px-5">
        {aktivitas.length === 0 ? (
          <p className="py-6 text-center text-sm text-muted-foreground">
            Belum ada aktivitas.
          </p>
        ) : (
          <ul className="flex flex-col">
            {aktivitas.map((a) => (
              <li
                key={a.id}
                className="flex items-center justify-between gap-3 border-b py-2.5 text-sm last:border-0 last:pb-0"
              >
                <div>
                  <div className="font-semibold">{a.judul}</div>
                  <div className="text-xs text-muted-foreground">
                    {a.keterangan}
                  </div>
                </div>
                <div className="shrink-0 text-xs text-muted-foreground">
                  {a.waktu}
                </div>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}

export function AktivitasTerbaruSkeleton() {
  return (
    <Card className="py-5">
      <CardHeader className="px-5">
        <CardTitle className="text-sm">Aktivitas Terbaru</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-3 px-5">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="h-8 animate-pulse rounded bg-muted" />
        ))}
      </CardContent>
    </Card>
  );
}

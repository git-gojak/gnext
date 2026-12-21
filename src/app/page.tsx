import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { PageHeader } from "@/components/layout/page-header";

// Halaman ini selalu ambil data terbaru dari database saat diminta,
// jadi tidak bisa (dan tidak perlu) di-prapaketkan statis di bawah
// mode Cache Components Next.js 16.
export const instant = false;
import {
  ambilAktivitasTerbaru,
  ambilJadwalPerawatan,
  ambilStatistik,
  type StatusJadwal,
} from "@/lib/data/dasbor";

const LABEL_STATUS: Record<StatusJadwal, string> = {
  terlambat: "Terlambat",
  segera: "Segera",
  terjadwal: "Terjadwal",
};

const VARIAN_STATUS: Record<
  StatusJadwal,
  "destructive" | "warning" | "success"
> = {
  terlambat: "destructive",
  segera: "warning",
  terjadwal: "success",
};

const formatTanggalHariIni = new Intl.DateTimeFormat("id-ID", {
  day: "numeric",
  month: "long",
  year: "numeric",
});

export default async function DasborPage() {
  const [statistik, jadwalPerawatan, aktivitasTerbaru] = await Promise.all([
    ambilStatistik(),
    ambilJadwalPerawatan(),
    ambilAktivitasTerbaru(),
  ]);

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
      <PageHeader
        title="Dasbor"
        subtitle={`Ringkasan inventaris & maintenance — ${formatTanggalHariIni.format(new Date())}`}
      />

      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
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
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-[1.3fr_1fr]">
        <Card className="py-5">
          <CardHeader className="px-5">
            <CardTitle className="text-sm">Jadwal Perawatan</CardTitle>
          </CardHeader>
          <CardContent className="px-5">
            {jadwalPerawatan.length === 0 ? (
              <p className="py-6 text-center text-sm text-muted-foreground">
                Belum ada jadwal perawatan.
              </p>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Perangkat</TableHead>
                    <TableHead>Jenis</TableHead>
                    <TableHead>Jadwal</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {jadwalPerawatan.map((j) => (
                    <TableRow key={j.id}>
                      <TableCell className="font-medium">
                        {j.perangkat}
                      </TableCell>
                      <TableCell>{j.jenis}</TableCell>
                      <TableCell>{j.jadwal}</TableCell>
                      <TableCell>
                        <Badge variant={VARIAN_STATUS[j.status]}>
                          {LABEL_STATUS[j.status]}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>

        <Card className="py-5">
          <CardHeader className="px-5">
            <CardTitle className="text-sm">Aktivitas Terbaru</CardTitle>
          </CardHeader>
          <CardContent className="px-5">
            {aktivitasTerbaru.length === 0 ? (
              <p className="py-6 text-center text-sm text-muted-foreground">
                Belum ada aktivitas.
              </p>
            ) : (
              <ul className="flex flex-col">
                {aktivitasTerbaru.map((a) => (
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
      </div>
    </>
  );
}

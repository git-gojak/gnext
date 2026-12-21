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

const statistik = [
  { label: "Total Komputer", nilai: 182, ket: "12 diarsipkan" },
  { label: "Total Printer", nilai: 47, ket: "3 diarsipkan" },
  { label: "Maintenance Bulan Ini", nilai: 23, ket: "Perawatan + Perbaikan" },
  { label: "Perolehan Tahun Ini", nilai: 15, ket: "Unit baru 2026" },
] as const;

const jadwalPerawatan = [
  {
    perangkat: "PC-ADM-014",
    jenis: "Komputer",
    jadwal: "18 Des 2026",
    status: "Terlambat",
    variant: "destructive",
  },
  {
    perangkat: "HP LaserJet M404",
    jenis: "Printer",
    jadwal: "22 Des 2026",
    status: "Segera",
    variant: "warning",
  },
  {
    perangkat: "PC-FIN-003",
    jenis: "Komputer",
    jadwal: "29 Des 2026",
    status: "Segera",
    variant: "warning",
  },
  {
    perangkat: "PC-HRD-007",
    jenis: "Komputer",
    jadwal: "14 Jan 2027",
    status: "Terjadwal",
    variant: "success",
  },
] as const;

const aktivitasTerbaru = [
  {
    nama: "Catat maintenance",
    ket: "PC-OPS-021 · Perawatan",
    waktu: "10 menit lalu",
  },
  { nama: "Tambah komputer", ket: "PC-MKT-019", waktu: "1 jam lalu" },
  { nama: "Arsipkan printer", ket: "Canon LBP2900", waktu: "3 jam lalu" },
  {
    nama: "Ubah data printer",
    ket: "HP LaserJet M404",
    waktu: "Kemarin",
  },
] as const;

export default function DasborPage() {
  return (
    <>
      <PageHeader
        title="Dasbor"
        subtitle="Ringkasan inventaris & maintenance — 21 Des 2026"
      />

      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {statistik.map((s) => (
          <Card key={s.label} className="gap-2 py-4 sm:py-5">
            <CardHeader className="px-4 sm:px-5">
              <CardTitle className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                {s.label}
              </CardTitle>
            </CardHeader>
            <CardContent className="px-4 sm:px-5">
              <div className="text-2xl font-bold sm:text-3xl">{s.nilai}</div>
              <p className="mt-1 text-xs text-muted-foreground">{s.ket}</p>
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
                  <TableRow key={j.perangkat}>
                    <TableCell className="font-medium">
                      {j.perangkat}
                    </TableCell>
                    <TableCell>{j.jenis}</TableCell>
                    <TableCell>{j.jadwal}</TableCell>
                    <TableCell>
                      <Badge variant={j.variant}>{j.status}</Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card className="py-5">
          <CardHeader className="px-5">
            <CardTitle className="text-sm">Aktivitas Terbaru</CardTitle>
          </CardHeader>
          <CardContent className="px-5">
            <ul className="flex flex-col">
              {aktivitasTerbaru.map((a, i) => (
                <li
                  key={i}
                  className="flex items-center justify-between gap-3 border-b py-2.5 text-sm last:border-0 last:pb-0"
                >
                  <div>
                    <div className="font-semibold">{a.nama}</div>
                    <div className="text-xs text-muted-foreground">
                      {a.ket}
                    </div>
                  </div>
                  <div className="shrink-0 text-xs text-muted-foreground">
                    {a.waktu}
                  </div>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>
    </>
  );
}

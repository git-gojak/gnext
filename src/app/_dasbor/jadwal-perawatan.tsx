import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { connection } from "next/server";

import { ambilJadwalPerawatan, type StatusJadwal } from "@/lib/data/dasbor";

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

export async function JadwalPerawatan() {
  await connection();
  const jadwal = await ambilJadwalPerawatan();

  return (
    <Card className="py-5">
      <CardHeader className="px-5">
        <CardTitle className="text-sm">Jadwal Perawatan</CardTitle>
      </CardHeader>
      <CardContent className="px-5">
        {jadwal.length === 0 ? (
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
              {jadwal.map((j) => (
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
  );
}

export function JadwalPerawatanSkeleton() {
  return (
    <Card className="py-5">
      <CardHeader className="px-5">
        <CardTitle className="text-sm">Jadwal Perawatan</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-3 px-5">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="h-5 animate-pulse rounded bg-muted" />
        ))}
      </CardContent>
    </Card>
  );
}

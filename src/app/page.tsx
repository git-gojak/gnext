import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col gap-6 bg-background p-6 text-foreground sm:p-10">
      <header>
        <h1 className="text-2xl font-semibold tracking-tight">
          GNext — GoJak TechOps
        </h1>
        <p className="text-muted-foreground">
          Pratinjau komponen dasar (shadcn/ui, tema Biru Teknis)
        </p>
      </header>

      <div className="grid gap-6 sm:grid-cols-3">
        <Card>
          <CardHeader>
            <CardDescription>Komputer</CardDescription>
            <CardTitle className="text-3xl">128</CardTitle>
          </CardHeader>
          <CardContent>
            <Badge variant="success">Aktif</Badge>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardDescription>Printer</CardDescription>
            <CardTitle className="text-3xl">34</CardTitle>
          </CardHeader>
          <CardContent>
            <Badge variant="warning">3 Perlu Tinta</Badge>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardDescription>Jadwal Jatuh Tempo</CardDescription>
            <CardTitle className="text-3xl">7</CardTitle>
          </CardHeader>
          <CardContent>
            <Badge variant="destructive">Perlu Perhatian</Badge>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Jadwal Perawatan</CardTitle>
          <CardDescription>Contoh tabel dan badge status</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Aset</TableHead>
                <TableHead>Jenis</TableHead>
                <TableHead>Jadwal</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell>KOM-0012</TableCell>
                <TableCell>Komputer</TableCell>
                <TableCell>22 Des 2026</TableCell>
                <TableCell>
                  <Badge variant="warning">Jatuh Tempo</Badge>
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell>PRN-0045</TableCell>
                <TableCell>Printer</TableCell>
                <TableCell>18 Des 2026</TableCell>
                <TableCell>
                  <Badge variant="destructive">Terlambat</Badge>
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell>KOM-0031</TableCell>
                <TableCell>Komputer</TableCell>
                <TableCell>2 Jan 2027</TableCell>
                <TableCell>
                  <Badge variant="success">Terjadwal</Badge>
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Separator />

      <Card className="max-w-sm">
        <CardHeader>
          <CardTitle>Masuk</CardTitle>
          <CardDescription>Contoh formulir</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" placeholder="nama@gojak.test" />
          </div>
          <Button>Masuk</Button>
        </CardContent>
      </Card>
    </div>
  );
}

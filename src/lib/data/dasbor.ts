import { sql } from "@/lib/db";

export type Statistik = {
  totalKomputer: number;
  komputerArsip: number;
  totalPrinter: number;
  printerArsip: number;
  maintenanceBulanIni: number;
  perolehanTahunIni: number;
};

export type StatusJadwal = "terlambat" | "segera" | "terjadwal";

export type BarisJadwal = {
  id: string;
  perangkat: string;
  jenis: string;
  jadwal: string;
  status: StatusJadwal;
};

export type BarisAktivitas = {
  id: string;
  judul: string;
  keterangan: string;
  waktu: string;
};

const LABEL_EVENT: Record<string, string> = {
  create: "Tambah",
  update: "Ubah data",
  archive: "Arsipkan",
  unarchive: "Aktifkan kembali",
  delete: "Hapus",
};

const LABEL_TARGET: Record<string, string> = {
  computer: "komputer",
  printer: "printer",
  maintenance: "maintenance",
  user: "pengguna",
};

/**
 * Catatan: pakai kolom `_public` (sudah disamarkan di server lewat
 * view/kolom turunan) karena dasbor ini belum di belakang login.
 * Begitu Neon Auth terpasang di gnext, ganti ke kolom asli untuk
 * pengguna yang sudah masuk — lihat AGENTS.md aturan #6.
 */
export async function ambilStatistik(): Promise<Statistik> {
  const baris = await sql`
    select
      (select count(*) from computers where archived_at is null) as total_komputer,
      (select count(*) from computers where archived_at is not null) as komputer_arsip,
      (select count(*) from printers where archived_at is null) as total_printer,
      (select count(*) from printers where archived_at is not null) as printer_arsip,
      (select count(*) from maintenance
        where date_trunc('month', tanggal) = date_trunc('month', current_date)
      ) as maintenance_bulan_ini,
      (select count(*) from computers
        where date_trunc('year', created_at) = date_trunc('year', current_date)
      ) + (select count(*) from printers
        where date_trunc('year', created_at) = date_trunc('year', current_date)
      ) as perolehan_tahun_ini
  `;
  const r = baris[0] as Record<string, string>;
  return {
    totalKomputer: Number(r.total_komputer),
    komputerArsip: Number(r.komputer_arsip),
    totalPrinter: Number(r.total_printer),
    printerArsip: Number(r.printer_arsip),
    maintenanceBulanIni: Number(r.maintenance_bulan_ini),
    perolehanTahunIni: Number(r.perolehan_tahun_ini),
  };
}

function statusDariJadwal(jadwal: string): StatusJadwal {
  const hariIni = new Date();
  hariIni.setHours(0, 0, 0, 0);
  const tgl = new Date(jadwal);
  const bedaHari = Math.round(
    (tgl.getTime() - hariIni.getTime()) / (1000 * 60 * 60 * 24)
  );
  if (bedaHari < 0) return "terlambat";
  if (bedaHari <= 14) return "segera";
  return "terjadwal";
}

const formatTanggal = new Intl.DateTimeFormat("id-ID", {
  day: "numeric",
  month: "short",
  year: "numeric",
});

export async function ambilJadwalPerawatan(
  batas = 5
): Promise<BarisJadwal[]> {
  const baris = await sql`
    select id, nama_aset_public, jenis_aset, jadwal
    from maintenance
    where jadwal is not null
    order by jadwal asc
    limit ${batas}
  `;
  return (baris as Record<string, string>[]).map((b) => ({
    id: b.id,
    perangkat: b.nama_aset_public ?? "(tersamar)",
    jenis: b.jenis_aset === "printer" ? "Printer" : "Komputer",
    jadwal: formatTanggal.format(new Date(b.jadwal)),
    status: statusDariJadwal(b.jadwal),
  }));
}

function waktuRelatif(tanggal: string): string {
  const detik = Math.max(
    0,
    Math.round((Date.now() - new Date(tanggal).getTime()) / 1000)
  );
  if (detik < 60) return "Baru saja";
  const menit = Math.round(detik / 60);
  if (menit < 60) return `${menit} menit lalu`;
  const jam = Math.round(menit / 60);
  if (jam < 24) return `${jam} jam lalu`;
  const hari = Math.round(jam / 24);
  if (hari === 1) return "Kemarin";
  if (hari < 7) return `${hari} hari lalu`;
  return formatTanggal.format(new Date(tanggal));
}

export async function ambilAktivitasTerbaru(
  batas = 5
): Promise<BarisAktivitas[]> {
  const baris = await sql`
    select
      a.id,
      a.event_type,
      a.target_type,
      a.created_at,
      coalesce(c.komputer_public, p.serial_public, m.nama_aset_public) as nama
    from activity_logs a
    left join computers c on c.id = a.computer_id
    left join printers p on p.id = a.printer_id
    left join maintenance m on m.id = a.maintenance_id
    order by a.created_at desc
    limit ${batas}
  `;
  return (baris as Record<string, string>[]).map((b) => {
    const label = LABEL_EVENT[b.event_type] ?? b.event_type;
    const target = LABEL_TARGET[b.target_type] ?? b.target_type;
    return {
      id: String(b.id),
      judul: `${label} ${target}`,
      keterangan: b.nama ?? "—",
      waktu: waktuRelatif(b.created_at),
    };
  });
}

import { Suspense } from "react";

import { PageHeader } from "@/components/layout/page-header";
import {
  AktivitasTerbaru,
  AktivitasTerbaruSkeleton,
} from "./_dasbor/aktivitas-terbaru";
import {
  JadwalPerawatan,
  JadwalPerawatanSkeleton,
} from "./_dasbor/jadwal-perawatan";
import {
  KartuStatistik,
  KartuStatistikSkeleton,
} from "./_dasbor/kartu-statistik";
import {
  SubjudulDasbor,
  SubjudulDasborSkeleton,
} from "./_dasbor/subjudul-dasbor";

export default function DasborPage() {
  return (
    <>
      <PageHeader
        title="Dasbor"
        subtitle={
          <Suspense fallback={<SubjudulDasborSkeleton />}>
            <SubjudulDasbor />
          </Suspense>
        }
      />

      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        <Suspense fallback={<KartuStatistikSkeleton />}>
          <KartuStatistik />
        </Suspense>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-[1.3fr_1fr]">
        <Suspense fallback={<JadwalPerawatanSkeleton />}>
          <JadwalPerawatan />
        </Suspense>
        <Suspense fallback={<AktivitasTerbaruSkeleton />}>
          <AktivitasTerbaru />
        </Suspense>
      </div>
    </>
  );
}

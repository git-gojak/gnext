import { PageHeader } from "@/components/layout/page-header";
import { Card, CardContent } from "@/components/ui/card";

export function SegeraHadir({ judul }: { judul: string }) {
  return (
    <>
      <PageHeader title={judul} />
      <Card>
        <CardContent className="px-5 py-8 text-center text-muted-foreground">
          Halaman ini sedang dikerjakan.
        </CardContent>
      </Card>
    </>
  );
}

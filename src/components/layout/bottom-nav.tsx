"use client";

import type { ComponentType } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { QrCode } from "lucide-react";

import { cn } from "@/lib/utils";
import { navBawahKanan, navBawahKiri } from "@/lib/nav";

function ItemNav({
  href,
  label,
  icon: Icon,
  aktif,
}: {
  href: string;
  label: string;
  icon: ComponentType<{ className?: string }>;
  aktif: boolean;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "flex flex-col items-center gap-0.5 px-2 py-1 text-[11px] font-semibold text-muted-foreground",
        aktif && "text-primary"
      )}
    >
      <Icon className="size-5" />
      {label}
    </Link>
  );
}

export function BottomNav() {
  const pathname = usePathname();
  const cocok = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-10 flex items-center justify-around border-t bg-card px-1 pt-2 sm:hidden"
      style={{ paddingBottom: "calc(0.5rem + env(safe-area-inset-bottom))" }}
    >
      {navBawahKiri.map((item) => (
        <ItemNav key={item.href} {...item} aktif={cocok(item.href)} />
      ))}
      <Link
        href="/qr"
        aria-label="Pindai QR"
        className="-mt-5 flex size-12 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-md"
      >
        <QrCode className="size-6" />
      </Link>
      {navBawahKanan.map((item) => (
        <ItemNav key={item.href} {...item} aktif={cocok(item.href)} />
      ))}
    </nav>
  );
}

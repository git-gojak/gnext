"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/utils";
import { navUtama } from "@/lib/nav";

export function Sidebar() {
  const pathname = usePathname();

  return (
    <nav className="hidden w-60 shrink-0 border-r bg-card px-3 py-4 sm:flex sm:flex-col">
      <div className="mb-5 flex items-center gap-2 px-2 text-lg font-bold">
        <span className="size-2.5 shrink-0 rounded-sm bg-primary" />
        gnext
      </div>
      <div className="flex flex-col gap-0.5">
        {navUtama.map(({ href, label, icon: Icon }) => {
          const aktif = href === "/" ? pathname === "/" : pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex items-center gap-2.5 rounded-md px-2.5 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground",
                aktif && "bg-accent text-primary hover:text-primary"
              )}
            >
              <Icon className="size-[18px] shrink-0" />
              {label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

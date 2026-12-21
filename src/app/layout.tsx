import type { Metadata } from "next";

import { AppShell } from "@/components/layout/app-shell";
import { skripTema } from "@/lib/theme-script";
import "./globals.css";

export const metadata: Metadata = {
  title: "GNext — GoJak TechOps",
  description: "Inventaris dan maintenance komputer/printer GoJak",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className="h-full antialiased" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: skripTema }} />
      </head>
      <body className="min-h-full bg-background text-foreground">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}

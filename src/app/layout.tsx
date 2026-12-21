import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GNext — GoJak TechOps",
  description: "Inventaris dan maintenance komputer/printer GoJak",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className="h-full antialiased" suppressHydrationWarning>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}

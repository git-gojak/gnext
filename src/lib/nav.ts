import {
  LayoutDashboard,
  Monitor,
  Printer,
  Wrench,
  ClipboardCheck,
  Droplet,
  BookOpen,
  type LucideIcon,
} from "lucide-react";

export type NavItem = {
  href: string;
  label: string;
  icon: LucideIcon;
};

/** Menu lengkap untuk nav samping (desktop). */
export const navUtama: NavItem[] = [
  { href: "/", label: "Dasbor", icon: LayoutDashboard },
  { href: "/komputer", label: "Komputer", icon: Monitor },
  { href: "/printer", label: "Printer", icon: Printer },
  { href: "/maintenance", label: "Maintenance", icon: Wrench },
  { href: "/evaluasi", label: "Evaluasi", icon: ClipboardCheck },
  { href: "/pengajuan-tinta", label: "Pengajuan Tinta", icon: Droplet },
  { href: "/panduan", label: "Panduan", icon: BookOpen },
];

/** Subset untuk menu bawah (mobile) — tombol QR disisipkan terpisah di tengah. */
export const navBawahKiri: NavItem[] = [
  { href: "/", label: "Dasbor", icon: LayoutDashboard },
  { href: "/komputer", label: "Komputer", icon: Monitor },
];

export const navBawahKanan: NavItem[] = [
  { href: "/printer", label: "Printer", icon: Printer },
  { href: "/maintenance", label: "Maintenance", icon: Wrench },
];

"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";

import { Button } from "@/components/ui/button";

const PERISTIWA_TEMA_BERUBAH = "tema-berubah";

function subscribe(onStoreChange: () => void) {
  window.addEventListener(PERISTIWA_TEMA_BERUBAH, onStoreChange);
  return () => window.removeEventListener(PERISTIWA_TEMA_BERUBAH, onStoreChange);
}

function ambilStatusGelap() {
  return document.documentElement.classList.contains("dark");
}

function ambilStatusGelapServer() {
  return false;
}

export function ThemeToggle() {
  const gelap = useSyncExternalStore(
    subscribe,
    ambilStatusGelap,
    ambilStatusGelapServer
  );

  function alihkan() {
    const nilaiBaru = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", nilaiBaru);
    try {
      localStorage.setItem("tema", nilaiBaru ? "gelap" : "terang");
    } catch {
      // localStorage bisa gagal (mode privat, dll) — abaikan saja.
    }
    window.dispatchEvent(new Event(PERISTIWA_TEMA_BERUBAH));
  }

  return (
    <Button
      type="button"
      variant="outline"
      size="icon"
      onClick={alihkan}
      aria-label={gelap ? "Ganti ke mode terang" : "Ganti ke mode gelap"}
    >
      {gelap ? <Sun className="size-4" /> : <Moon className="size-4" />}
    </Button>
  );
}

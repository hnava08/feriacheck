"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import type { ReactNode } from "react";

const WalletMultiButton = dynamic(
  async () =>
    (await import("@solana/wallet-adapter-react-ui")).WalletMultiButton,
  { ssr: false }
);

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-[var(--fc-bg)] text-[var(--fc-ink)]">
      <header className="border-b border-[var(--fc-line)] bg-[var(--fc-surface)]">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-4 px-4 py-3">
          <nav className="flex flex-wrap items-center gap-4 text-sm">
            <Link href="/" className="text-lg font-semibold tracking-tight">
              FeriaCheck
            </Link>
            <Link href="/create" className="opacity-80 hover:opacity-100">
              Crear apartado
            </Link>
            <Link href="/holds" className="opacity-80 hover:opacity-100">
              Mis apartados
            </Link>
          </nav>
          <WalletMultiButton />
        </div>
      </header>
      <main className="mx-auto max-w-3xl px-4 py-8">{children}</main>
    </div>
  );
}

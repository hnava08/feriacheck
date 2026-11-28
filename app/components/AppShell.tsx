"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import type { ReactNode } from "react";
import { Logo } from "@/components/Logo";

const WalletMultiButton = dynamic(
  async () =>
    (await import("@solana/wallet-adapter-react-ui")).WalletMultiButton,
  { ssr: false }
);

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-dvh">
      <header className="fc-glass sticky top-0 z-40">
        <div
          className="mx-auto flex max-w-5xl items-center justify-between gap-4"
          style={{ padding: "0.85rem var(--pad)" }}
        >
          <Link href="/" className="shrink-0">
            <Logo />
          </Link>
          <nav className="hidden items-center gap-6 text-[var(--step-small)] sm:flex">
            <Link href="/create" className="text-[var(--muted)] hover:text-[var(--ink)]">
              Crear
            </Link>
            <Link href="/holds" className="text-[var(--muted)] hover:text-[var(--ink)]">
              Mis apartados
            </Link>
            <Link
              href="/proof/demo"
              className="text-[var(--muted)] hover:text-[var(--ink)]"
            >
              Comprobante
            </Link>
          </nav>
          <WalletMultiButton />
        </div>
      </header>
      <main
        className="mx-auto w-full max-w-5xl"
        style={{ padding: "clamp(2rem, 6vw, 4rem) var(--pad) 4rem" }}
      >
        {children}
      </main>
      <footer
        className="mx-auto max-w-5xl border-t border-[var(--line)]"
        style={{ padding: "1.5rem var(--pad) 2.5rem" }}
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <p className="text-[var(--step-small)] text-[var(--muted)]">
            Santa Cruz · Solana Devnet · Dev3pack Bolivia
          </p>
          <p className="max-w-md text-[11px] leading-snug text-[var(--muted)]/80">
            Foto feria: Calle Linares, Bolivia — Jerrye &amp; Roy Klotz MD, CC
            BY-SA 3.0. Santa Cruz: EEJCC, CC BY-SA 4.0.
          </p>
        </div>
        <p
          className="fc-display mt-8 overflow-hidden text-[clamp(4rem,18vw,9rem)] leading-none text-white/10"
          aria-hidden
        >
          FeriaCheck
        </p>
      </footer>
    </div>
  );
}

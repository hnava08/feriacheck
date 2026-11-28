"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { DemoBanner } from "@/components/DemoBanner";
import { Logo } from "@/components/Logo";

const WalletMultiButton = dynamic(
  async () =>
    (await import("@solana/wallet-adapter-react-ui")).WalletMultiButton,
  { ssr: false }
);

const NAV = [
  { href: "/create", label: "Crear" },
  { href: "/holds", label: "Mis apartados" },
  { href: "/proof/demo", label: "Comprobante" },
] as const;

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [overHero, setOverHero] = useState(isHome);

  useEffect(() => {
    if (!isHome) {
      setOverHero(false);
      return;
    }
    const onScroll = () => setOverHero(window.scrollY < window.innerHeight * 0.72);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isHome]);

  return (
    <div className="min-h-dvh">
      <header
        className={`fc-glass sticky top-0 z-40 ${overHero ? "fc-glass--over-hero" : ""}`}
      >
        <div
          className="mx-auto flex max-w-5xl items-center justify-between gap-3"
          style={{ padding: "0.85rem var(--pad)" }}
        >
          <Link href="/" className="shrink-0">
            <Logo />
          </Link>
          <nav className="hidden items-center gap-6 text-[var(--step-small)] font-medium md:flex">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="transition-opacity hover:opacity-100 opacity-80"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <WalletMultiButton />
        </div>
        <nav
          className="mx-auto flex max-w-5xl gap-4 overflow-x-auto pb-3 text-[var(--step-small)] font-medium md:hidden"
          style={{ paddingInline: "var(--pad)" }}
          aria-label="Secciones"
        >
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="whitespace-nowrap opacity-80 transition-opacity hover:opacity-100"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </header>

      {isHome ? (
        <main>{children}</main>
      ) : (
        <main
          className="mx-auto w-full max-w-5xl"
          style={{ padding: "clamp(1.75rem, 5vw, 3.25rem) var(--pad) 4rem" }}
        >
          <DemoBanner />
          {children}
        </main>
      )}

      <footer
        className="border-t border-[var(--line)] bg-[var(--bg-elevated)]"
        style={{ padding: "2rem var(--pad) 2.75rem" }}
      >
        <div className="mx-auto flex max-w-5xl flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-2">
            <Logo />
            <p className="text-[var(--step-small)] text-[var(--muted)]">
              Santa Cruz · Solana Devnet · Dev3pack Bolivia
            </p>
          </div>
          <p className="max-w-md text-[11px] leading-snug text-[var(--muted)]">
            Plaza 24 de Septiembre y Catedral San Lorenzo: Wikimedia Commons,
            CC BY-SA. Equipetrol: EEJCC, CC BY-SA 4.0.
          </p>
        </div>
        <p
          className="fc-brand mx-auto mt-10 max-w-5xl overflow-hidden text-[clamp(3.5rem,14vw,7.5rem)] leading-none"
          style={{ color: "color-mix(in oklab, var(--ink) 8%, transparent)" }}
          aria-hidden
        >
          FeriaCheck
        </p>
      </footer>
    </div>
  );
}

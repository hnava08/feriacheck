"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { Logo } from "@/components/Logo";
import { WalletButton } from "@/components/WalletButton";

const NAV = [
  { href: "/create", label: "Crear" },
  { href: "/holds", label: "Mis apartados" },
] as const;

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="min-h-dvh">
      <header className="fc-glass sticky top-0 z-40">
        <div
          className="mx-auto flex max-w-5xl flex-col"
          style={{ padding: "0.85rem var(--pad) 0.65rem" }}
        >
          <div className="flex items-center justify-between gap-4">
            <Link href="/" className="shrink-0" aria-label="Inicio FeriaCheck">
              <Logo />
            </Link>
            <nav
              className="hidden items-center gap-6 sm:flex"
              aria-label="Principal"
            >
              {NAV.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="fc-nav-link"
                  data-active={pathname === item.href ? "true" : "false"}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <WalletButton />
          </div>
          <nav className="fc-mobile-nav" aria-label="Móvil">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="fc-nav-link whitespace-nowrap"
                data-active={pathname === item.href ? "true" : "false"}
              >
                {item.label}
              </Link>
            ))}
          </nav>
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
        style={{ padding: "1.25rem var(--pad) 2rem" }}
      >
        <p className="text-[var(--step-small)] text-[var(--muted)]">
          FeriaCheck · Santa Cruz de la Sierra
        </p>
      </footer>
    </div>
  );
}

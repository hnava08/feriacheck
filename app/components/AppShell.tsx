"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { Logo } from "@/components/Logo";
import { WalletButton } from "@/components/WalletButton";

const NAV = [
  { href: "/create", label: "Crear" },
  { href: "/holds", label: "Mis apartados" },
] as const;

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [overHero, setOverHero] = useState(isHome);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 8);
      if (isHome) {
        // Mientras el hero (foto oscura) sigue detrás de la nav
        setOverHero(y < window.innerHeight * 0.55);
      } else {
        setOverHero(false);
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isHome]);

  const navClass = [
    "fc-sticky-nav",
    scrolled ? "fc-sticky-nav--scrolled" : "",
    overHero ? "fc-sticky-nav--over-hero" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className="min-h-dvh">
      <header className={navClass}>
        <div className="fc-sticky-nav__bar">
          <Link href="/" className="fc-logo-link shrink-0">
            <Logo size={scrolled ? 36 : 44} />
          </Link>
          <nav className="fc-sticky-nav__links hidden md:flex" aria-label="Principal">
            {NAV.map((item) => {
              const active =
                pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`fc-nav-link ${active ? "is-active" : ""}`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="fc-wallet-slot">
            <WalletButton />
          </div>
        </div>
        <nav
          className="fc-sticky-nav__mobile md:hidden"
          aria-label="Secciones"
        >
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="fc-nav-link whitespace-nowrap"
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
          {children}
        </main>
      )}

      <footer
        className="border-t border-[var(--line)] bg-[var(--bg)]"
        style={{ padding: "2rem var(--pad) 2.75rem" }}
      >
        <div className="mx-auto flex max-w-5xl flex-wrap items-end justify-between gap-4">
          <Logo size={36} />
          <nav className="flex flex-wrap gap-4 text-sm" aria-label="Legal">
            <Link href="/privacidad" className="fc-nav-link">
              Privacidad
            </Link>
            <Link href="/terminos" className="fc-nav-link">
              Términos
            </Link>
          </nav>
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

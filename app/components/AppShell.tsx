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
                pathname === item.href ||
                (item.href !== "/proof/demo" && pathname.startsWith(item.href));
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
          <WalletMultiButton />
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
          <DemoBanner />
          {children}
        </main>
      )}

      <footer
        className="border-t border-[var(--line)] bg-[var(--bg)]"
        style={{ padding: "2rem var(--pad) 2.75rem" }}
      >
        <div className="mx-auto max-w-5xl">
          <Logo size={36} />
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

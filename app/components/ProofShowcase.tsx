"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ScrollReveal } from "@/components/ScrollReveal";

const STAGES = [
  {
    id: "pending",
    label: "Pendiente",
    title: "Seña registrada",
    copy: "El vendedor apartó el ítem. El comprador todavía no confirmó.",
  },
  {
    id: "accepted",
    label: "Aceptado",
    title: "Ambos de acuerdo",
    copy: "El comprador firmó con Phantom. Ya no es solo un mensaje de WhatsApp.",
  },
  {
    id: "completed",
    label: "Completado",
    title: "Entregado y cerrado",
    copy: "El comprobante queda público: cualquiera puede verificar el cierre.",
  },
] as const;

export function ProofShowcase() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const nodes = trackRef.current?.querySelectorAll<HTMLElement>("[data-stage]");
    if (!nodes?.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!visible) return;
        const idx = Number(visible.target.getAttribute("data-stage"));
        if (!Number.isNaN(idx)) setActive(idx);
      },
      { threshold: [0.35, 0.55, 0.7], rootMargin: "-20% 0px -35% 0px" }
    );

    nodes.forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, []);

  const stage = STAGES[active];

  return (
    <section className="fc-bleed fc-proof-section">
      <div className="mx-auto max-w-5xl px-[var(--pad)] py-[clamp(3.5rem,9vw,6rem)]">
        <ScrollReveal className="max-w-2xl space-y-4">
          <p className="fc-kicker">El comprobante FeriaCheck</p>
          <h2 className="fc-head">No es un pantallazo. Es prueba viva.</h2>
          <p className="fc-lead">
            Scrolleá el estado: pendiente, aceptado, completado. El mismo link
            sirve para compartir en la feria.
          </p>
        </ScrollReveal>

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
            <article className="fc-ticket fc-ticket--live" data-status={stage.id}>
              <div className="fc-ticket__stub" aria-hidden />
              <div className="fc-ticket__body">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="fc-ticket__brand">FeriaCheck</p>
                    <p className="fc-ticket__place">La Ramada · Santa Cruz</p>
                  </div>
                  <span className="fc-ticket__status">{stage.label}</span>
                </div>

                <h3 className="fc-ticket__title">iPhone 12 — puesto 14</h3>
                <p className="fc-ticket__meta">Seña 500,00 Bs · retiro domingo</p>

                <div className="fc-ticket__grid">
                  <div>
                    <p className="fc-ticket__label">Vendedor</p>
                    <p className="fc-mono">7xKXq…m9Q2</p>
                  </div>
                  <div>
                    <p className="fc-ticket__label">Comprador</p>
                    <p className="fc-mono">3pLm9…a2R8</p>
                  </div>
                </div>

                <div className="fc-ticket__progress" aria-hidden>
                  {STAGES.map((s, i) => (
                    <span
                      key={s.id}
                      className={`fc-ticket__dot ${i <= active ? "is-on" : ""}`}
                    />
                  ))}
                </div>
              </div>
            </article>

            <p className="mt-5 max-w-sm font-[family-name:var(--font-display)] text-2xl leading-tight tracking-tight text-[var(--ink)]">
              {stage.title}
            </p>
            <p className="mt-2 max-w-sm text-[var(--muted)]">{stage.copy}</p>
            <Link href="/proof/demo" className="fc-btn mt-6 inline-flex">
              Abrir comprobante demo
            </Link>
          </div>

          <div ref={trackRef} className="space-y-8 lg:col-span-7">
            {STAGES.map((s, i) => (
              <ScrollReveal
                key={s.id}
                as="article"
                delay={i * 80}
                className={`fc-stage-card ${active === i ? "is-active" : ""}`}
              >
                <div data-stage={i} className="fc-stage-card__inner">
                  <span className="fc-stage-card__n">0{i + 1}</span>
                  <div className="space-y-2">
                    <p className="fc-kicker !tracking-[0.12em]">{s.label}</p>
                    <h3 className="font-[family-name:var(--font-display)] text-[clamp(1.6rem,3vw,2.2rem)] leading-tight tracking-tight">
                      {s.title}
                    </h3>
                    <p className="fc-muted max-w-md">{s.copy}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

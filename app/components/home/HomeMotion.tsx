"use client";

import Image from "next/image";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { useEffect, useRef, useState } from "react";

const STEPS = [
  {
    n: "01",
    title: "Crear el apartado",
    body: "Ítem, seña en Bs y wallet del comprador.",
  },
  {
    n: "02",
    title: "Aceptar la seña",
    body: "El comprador confirma con Phantom.",
  },
  {
    n: "03",
    title: "Compartir la prueba",
    body: "Link público con el estado verificable.",
  },
] as const;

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

const ease = [0.22, 1, 0.36, 1] as const;

/** Una sola barra sutil: orienta sin competir con el contenido. */
function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });
  return <motion.div className="fc-scroll-progress" style={{ scaleX }} aria-hidden />;
}

/**
 * Motion 1 — Hero: entrada limpia + parallax suave al salir.
 * Nada de hints, ken burns ni overlays animados.
 */
function Hero() {
  const ref = useRef<HTMLElement | null>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const imgY = useTransform(
    scrollYProgress,
    [0, 1],
    reduce ? ["0%", "0%"] : ["0%", "12%"]
  );
  const contentOpacity = useTransform(
    scrollYProgress,
    [0, 0.55],
    [1, reduce ? 1 : 0.35]
  );

  return (
    <section ref={ref} className="fc-bleed fc-hero">
      <motion.div className="fc-hero__media" style={{ y: imgY }}>
        <Image
          src="/brand/plaza.jpg"
          alt="Plaza 24 de Septiembre, Santa Cruz de la Sierra"
          fill
          priority
          className="object-cover object-[center_35%]"
          sizes="100vw"
        />
      </motion.div>
      <div className="fc-hero__veil" aria-hidden />
      <motion.div
        className="fc-hero__content space-y-7"
        style={{ opacity: contentOpacity }}
        initial={reduce ? false : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease }}
      >
        <p className="fc-brand text-white">FeriaCheck</p>
        <h1 className="fc-display max-w-3xl text-white">
          Tu seña de feria, con comprobante.
        </h1>
        <p className="max-w-xl text-[length:var(--step-lead)] leading-snug text-white/80">
          Creá el apartado, el comprador acepta y cualquiera verifica el
          estado — pensado para Santa Cruz.
        </p>
        <div className="flex flex-wrap gap-3 pt-1">
          <Link href="/create" className="fc-btn fc-btn--on-dark">
            Crear apartado
          </Link>
          <Link href="/proof/demo" className="fc-btn fc-btn--ghost-on-dark">
            Ver comprobante
          </Link>
        </div>
      </motion.div>
    </section>
  );
}

/** Motion 2 — Pasos: un reveal ordenado, staggered corto, sin blur. */
function Steps() {
  return (
    <section className="mx-auto max-w-5xl space-y-12 px-[var(--pad)] py-[clamp(3.5rem,8vw,5.5rem)]">
      <motion.div
        className="max-w-2xl space-y-4"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.55, ease }}
      >
        <p className="fc-kicker">Cómo funciona</p>
        <h2 className="fc-head">Tres pasos. Cero discusión.</h2>
        <p className="fc-lead">
          La seña se registra como comprobante. En el MVP no se mueve plata
          on-chain: queda la prueba.
        </p>
      </motion.div>

      <ol className="fc-flow">
        {STEPS.map((step, i) => (
          <motion.li
            key={step.n}
            className="fc-flow__item"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5, delay: i * 0.08, ease }}
          >
            <span className="fc-flow__n">{step.n}</span>
            <h3 className="font-[family-name:var(--font-display)] text-[clamp(1.35rem,2.4vw,1.75rem)] tracking-tight">
              {step.title}
            </h3>
            <p className="fc-muted">{step.body}</p>
          </motion.li>
        ))}
      </ol>
    </section>
  );
}

/**
 * Motion 3 — Comprobante: único scroll “narrativo”.
 * Sticky ticket + cambio de estado = útil para entender el producto.
 */
function ProofPinned() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [active, setActive] = useState(0);
  const stage = STAGES[active];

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
      { threshold: 0.55, rootMargin: "-25% 0px -35% 0px" }
    );

    nodes.forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, []);

  return (
    <section className="fc-bleed fc-proof-section">
      <div className="mx-auto max-w-5xl px-[var(--pad)] py-[clamp(3.5rem,8vw,5.5rem)]">
        <motion.div
          className="max-w-2xl space-y-4"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.45 }}
          transition={{ duration: 0.55, ease }}
        >
          <p className="fc-kicker">El comprobante FeriaCheck</p>
          <h2 className="fc-head">No es un pantallazo. Es prueba viva.</h2>
          <p className="fc-lead">
            Al bajar, el ticket cambia de estado: pendiente, aceptado,
            completado.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
            <article className="fc-ticket" data-status={stage.id}>
              <div className="fc-ticket__stub" aria-hidden />
              <div className="fc-ticket__body">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="fc-ticket__brand">FeriaCheck</p>
                    <p className="fc-ticket__place">La Ramada · Santa Cruz</p>
                  </div>
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={stage.label}
                      className="fc-ticket__status"
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 6 }}
                      transition={{ duration: 0.22 }}
                    >
                      {stage.label}
                    </motion.span>
                  </AnimatePresence>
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

            <AnimatePresence mode="wait">
              <motion.div
                key={stage.id}
                className="mt-5"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
              >
                <p className="max-w-sm font-[family-name:var(--font-display)] text-2xl leading-tight tracking-tight">
                  {stage.title}
                </p>
                <p className="mt-2 max-w-sm text-[var(--muted)]">{stage.copy}</p>
              </motion.div>
            </AnimatePresence>

            <Link href="/proof/demo" className="fc-btn mt-6 inline-flex">
              Abrir comprobante demo
            </Link>
          </div>

          <div ref={trackRef} className="space-y-8 lg:col-span-7">
            {STAGES.map((s, i) => (
              <article
                key={s.id}
                data-stage={i}
                className={`fc-stage-card ${active === i ? "is-active" : ""}`}
              >
                <div className="fc-stage-card__inner">
                  <span className="fc-stage-card__n">0{i + 1}</span>
                  <div className="space-y-2">
                    <p className="fc-kicker !tracking-[0.12em]">{s.label}</p>
                    <h3 className="font-[family-name:var(--font-display)] text-[clamp(1.6rem,3vw,2.2rem)] leading-tight tracking-tight">
                      {s.title}
                    </h3>
                    <p className="fc-muted max-w-md">{s.copy}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/** Motion 4 — Cierre: una foto, un mensaje, un CTA. Sin scrub horizontal. */
function Closing() {
  return (
    <section className="fc-bleed relative min-h-[58dvh] overflow-hidden">
      <Image
        src="/brand/catedral.jpg"
        alt="Catedral Basílica de San Lorenzo, Santa Cruz"
        fill
        className="object-cover object-center"
        sizes="100vw"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(16,24,20,0.2) 0%, rgba(16,24,20,0.78) 100%)",
        }}
      />
      <motion.div
        className="relative mx-auto flex min-h-[58dvh] max-w-5xl flex-col justify-end px-[var(--pad)] py-14"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.55, ease }}
      >
        <p className="fc-head max-w-xl text-white">
          Hecho en Santa Cruz. Listo para la feria.
        </p>
        <Link href="/create" className="fc-btn fc-btn--on-dark mt-7 inline-flex w-fit">
          Empezar ahora
        </Link>
      </motion.div>
    </section>
  );
}

export function HomeMotion() {
  return (
    <div>
      <ScrollProgress />
      <Hero />
      <Steps />
      <ProofPinned />
      <Closing />
    </div>
  );
}

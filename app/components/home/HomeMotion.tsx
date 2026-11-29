"use client";

import Image from "next/image";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { Comprobante } from "@/components/Comprobante";
import { ScrollReveal } from "@/components/ScrollReveal";
import { PREVIEW_HOLD } from "@/lib/client";
import { HoldStatus } from "@/lib/feriacheck";

const STEPS = [
  {
    n: "01",
    title: "Crear el apartado",
    body: "Indicás el ítem, la seña en Bs y la wallet del comprador.",
  },
  {
    n: "02",
    title: "Aceptar la seña",
    body: "El comprador confirma con su wallet. Queda asentado.",
  },
  {
    n: "03",
    title: "Compartir el comprobante",
    body: "Mandás el link. Cualquiera ve si está pendiente, aceptado o cerrado.",
  },
] as const;

const STAGES = [
  {
    id: "pending",
    status: HoldStatus.Pending,
    label: "Pendiente",
    title: "Seña registrada",
    copy: "El vendedor apartó el ítem. El comprador todavía no confirmó.",
  },
  {
    id: "accepted",
    status: HoldStatus.Accepted,
    label: "Aceptado",
    title: "Ambos de acuerdo",
    copy: "El comprador firmó. Ya no es solo un mensaje de WhatsApp.",
  },
  {
    id: "completed",
    status: HoldStatus.Completed,
    label: "Completado",
    title: "Entregado y cerrado",
    copy: "El comprobante queda público: cualquiera puede verificar el cierre.",
  },
] as const;

const ease = [0.22, 1, 0.36, 1] as const;

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });
  return <motion.div className="fc-scroll-progress" style={{ scaleX }} aria-hidden />;
}

function Hero() {
  const ref = useRef<HTMLElement | null>(null);
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 90, damping: 18, mass: 0.4 });
  const sy = useSpring(my, { stiffness: 90, damping: 18, mass: 0.4 });

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const scrollY = useTransform(
    scrollYProgress,
    [0, 1],
    reduce ? ["0%", "0%"] : ["0%", "12%"]
  );
  const contentOpacity = useTransform(
    scrollYProgress,
    [0, 0.6],
    [1, reduce ? 1 : 0.2]
  );
  const contentY = useTransform(
    scrollYProgress,
    [0, 0.75],
    reduce ? [0, 0] : [0, 56]
  );

  const rotateX = useTransform(sy, [-0.5, 0.5], reduce ? [0, 0] : [7, -7]);
  const rotateY = useTransform(sx, [-0.5, 0.5], reduce ? [0, 0] : [-9, 9]);
  const mediaTransform = useMotionTemplate`translate3d(0, ${scrollY}, 0) scale(1.12) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;

  const onMove = (e: PointerEvent<HTMLElement>) => {
    if (reduce || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  return (
    <section
      ref={ref}
      className="fc-bleed fc-hero"
      onPointerMove={onMove}
      onPointerLeave={() => {
        mx.set(0);
        my.set(0);
      }}
    >
      <div className="fc-hero__stage" aria-hidden>
        <motion.div className="fc-hero__media" style={{ transform: mediaTransform }}>
          <Image
            src="/brand/plaza.jpg"
            alt="Plaza 24 de Septiembre, Santa Cruz de la Sierra"
            fill
            priority
            className="object-cover object-[center_35%]"
            sizes="100vw"
          />
        </motion.div>
      </div>
      <div className="fc-hero__veil" aria-hidden />
      <div className="fc-hero__glow" aria-hidden />
      <p className="fc-photo-credit">
        Plaza 24 de Septiembre · Wikimedia Commons · CC BY-SA
      </p>

      <motion.div
        className="fc-hero__content space-y-4 sm:space-y-7"
        style={{ opacity: contentOpacity, y: contentY }}
      >
        <ScrollReveal delay={40}>
          <p className="fc-brand fc-brand--hero" aria-label="FeriaCheck">
            <span className="fc-brand__chunk fc-brand__chunk--green">FER</span>
            <span className="fc-brand__chunk fc-brand__chunk--white">IACH</span>
            <span className="fc-brand__chunk fc-brand__chunk--green">ECK</span>
          </p>
        </ScrollReveal>
        <ScrollReveal delay={120}>
          <h1 className="fc-display fc-display--hero text-white">
            <span>Tu seña de feria,</span>
            <span>con comprobante.</span>
          </h1>
        </ScrollReveal>
        <ScrollReveal delay={200}>
          <p className="max-w-xl text-[length:var(--step-lead)] leading-snug text-white/80">
            Creá el apartado, el comprador acepta y cualquiera verifica el
            estado.
          </p>
        </ScrollReveal>
        <ScrollReveal delay={280}>
          <div className="flex flex-wrap gap-3 pt-1">
            <Link href="/create" className="fc-btn fc-btn--on-dark">
              Crear apartado
            </Link>
            <Link href="/holds" className="fc-btn fc-btn--ghost-on-dark">
              Mis apartados
            </Link>
          </div>
        </ScrollReveal>
      </motion.div>
    </section>
  );
}

function Steps() {
  return (
    <section className="mx-auto max-w-5xl space-y-10 px-[var(--pad)] py-[clamp(4rem,9vw,6.5rem)]">
      <ScrollReveal className="max-w-2xl space-y-4">
        <p className="fc-kicker">Cómo funciona</p>
        <h2 className="fc-head">Tres pasos. Cero discusión.</h2>
        <p className="fc-lead">
          La seña queda registrada en un comprobante. No se mueve plata:
          queda la prueba de lo acordado.
        </p>
      </ScrollReveal>

      <ol className="fc-flow">
        {STEPS.map((step, i) => (
          <ScrollReveal
            key={step.n}
            as="li"
            className="fc-flow__item"
            delay={i * 60}
            from="up"
            amount={0.25}
          >
            <span className="fc-flow__n">{step.n}</span>
            <div className="fc-flow__copy">
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </div>
          </ScrollReveal>
        ))}
      </ol>
    </section>
  );
}

function ProofPinned() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [active, setActive] = useState(0);
  const stage = STAGES[active];
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start center", "end center"],
  });
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    const root = trackRef.current;
    if (!root) return;
    const nodes = Array.from(
      root.querySelectorAll<HTMLElement>("[data-stage]")
    );
    if (!nodes.length) return;

    let raf = 0;
    const update = () => {
      raf = 0;
      const focusY = window.innerHeight * 0.5;
      let best = 0;
      let bestDist = Number.POSITIVE_INFINITY;
      for (const node of nodes) {
        const rect = node.getBoundingClientRect();
        const center = rect.top + rect.height / 2;
        const dist = Math.abs(center - focusY);
        const idx = Number(node.getAttribute("data-stage"));
        if (!Number.isNaN(idx) && dist < bestDist) {
          bestDist = dist;
          best = idx;
        }
      }
      setActive((prev) => (prev === best ? prev : best));
    };

    const onScroll = () => {
      if (raf) return;
      raf = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section ref={sectionRef} className="fc-bleed fc-proof-section">
      <div className="mx-auto max-w-5xl px-[var(--pad)] py-[clamp(3.5rem,8vw,5.5rem)]">
        <div className="max-w-2xl space-y-4">
          <p className="fc-kicker">El comprobante</p>
          <h2 className="fc-head">Como un recibo de verdad.</h2>
          <p className="fc-lead">
            Bajá: el sello del ticket cambia con cada estado.
          </p>
        </div>

        {/* Móvil: barra fina sticky (no tapa). Desktop: ticket sticky al costado. */}
        <div className="fc-proof-mobile-bar lg:hidden" aria-live="polite">
          <motion.span className="fc-proof-progress__bar" style={{ scaleX: progress }} aria-hidden />
          <div className="fc-proof-mobile-bar__row">
            <div className="fc-proof-progress__dots" aria-hidden>
              {STAGES.map((s, i) => (
                <span
                  key={s.id}
                  className={`fc-proof-progress__dot ${i <= active ? "is-on" : ""}`}
                />
              ))}
            </div>
            <p className="fc-proof-progress__label">
              {String(active + 1).padStart(2, "0")} / 03 · {stage.label}
            </p>
          </div>
        </div>

        <div className="fc-proof-layout mt-8 lg:mt-14">
          <aside className="fc-proof-panel" aria-live="polite">
            <div className="fc-proof-progress hidden lg:block" aria-hidden>
              <motion.span className="fc-proof-progress__bar" style={{ scaleX: progress }} />
              <div className="fc-proof-progress__dots">
                {STAGES.map((s, i) => (
                  <span
                    key={s.id}
                    className={`fc-proof-progress__dot ${i <= active ? "is-on" : ""}`}
                  />
                ))}
              </div>
              <p className="fc-proof-progress__label">
                {String(active + 1).padStart(2, "0")} / 03 · {stage.label}
              </p>
            </div>

            <motion.div
              key={stage.id}
              initial={reduce ? false : { transform: "translateY(14px) scale(0.98)" }}
              animate={{ transform: "translateY(0px) scale(1)" }}
              transition={{ type: "spring", duration: 0.45, bounce: 0.18 }}
            >
              <Comprobante
                hold={PREVIEW_HOLD}
                statusOverride={stage.status}
                statusLabelOverride={stage.label}
                proofUrl="/create"
              />
            </motion.div>

            <div className="fc-proof-panel__meta">
              <AnimatePresence mode="wait">
                <motion.div
                  key={stage.id}
                  initial={reduce ? false : { transform: "translateY(10px)" }}
                  animate={{ transform: "translateY(0px)" }}
                  exit={reduce ? undefined : { transform: "translateY(-8px)" }}
                  transition={{ duration: 0.28, ease }}
                >
                  <p className="fc-proof-panel__title">{stage.title}</p>
                  <p className="fc-proof-panel__copy">{stage.copy}</p>
                </motion.div>
              </AnimatePresence>
              <Link href="/create" className="fc-btn mt-5 inline-flex">
                Crear apartado
              </Link>
            </div>
          </aside>

          <div ref={trackRef} className="fc-stage-rail">
            {STAGES.map((s, i) => (
              <article
                key={s.id}
                data-stage={i}
                className={`fc-stage-row ${active === i ? "is-active" : ""}`}
              >
                <span className="fc-stage-row__n">0{i + 1}</span>
                <div className="fc-stage-row__copy">
                  <p className="fc-kicker !tracking-[0.12em]">{s.label}</p>
                  <h3>{s.title}</h3>
                  <p>{s.copy}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Closing() {
  const reduce = useReducedMotion();
  return (
    <section className="fc-bleed relative min-h-[62dvh] overflow-hidden">
      <motion.div
        className="absolute inset-0"
        initial={false}
        whileInView={reduce ? undefined : { scale: 1.08 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 1.35, ease }}
        style={{ scale: 1 }}
      >
        <Image
          src="/brand/catedral.jpg"
          alt="Catedral Basílica de San Lorenzo, Santa Cruz"
          fill
          className="object-cover object-center"
          sizes="100vw"
        />
      </motion.div>
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(16,24,20,0.2) 0%, rgba(16,24,20,0.78) 100%)",
        }}
      />
      <p className="fc-photo-credit">
        Catedral San Lorenzo · Wikimedia Commons · CC BY-SA
      </p>
      <div className="relative mx-auto flex min-h-[62dvh] max-w-5xl flex-col justify-end px-[var(--pad)] py-14">
        <ScrollReveal>
          <p className="fc-head max-w-xl text-white">
            Hecho en Santa Cruz. Listo para la feria.
          </p>
        </ScrollReveal>
        <ScrollReveal delay={120}>
          <Link href="/create" className="fc-btn fc-btn--on-dark mt-7 inline-flex w-fit">
            Empezar ahora
          </Link>
        </ScrollReveal>
      </div>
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

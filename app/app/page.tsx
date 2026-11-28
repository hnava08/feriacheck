import Image from "next/image";
import Link from "next/link";

export default function HomePage() {
  return (
    <div className="space-y-24">
      <section className="fc-rise space-y-8 pt-4">
        <h1 className="fc-display max-w-[13ch]">Tu seña queda en cadena.</h1>

        <div className="fc-title-shot">
          <Image
            src="/brand/santacruz.jpg"
            alt="Santa Cruz de la Sierra"
            fill
            priority
            className="object-cover object-center"
            sizes="(max-width: 1024px) 100vw, 960px"
          />
        </div>

        <p className="fc-lead fc-rise-delay max-w-xl">
          Convertí “te lo aparto” en un comprobante que se puede verificar.
          Pensado para ferias de Santa Cruz.
        </p>

        <div className="fc-rise-delay flex flex-wrap gap-3">
          <Link href="/create" className="fc-btn">
            Crear apartado
          </Link>
          <Link href="/holds" className="fc-btn fc-btn--ghost">
            Mis apartados
          </Link>
        </div>
      </section>

      <section className="grid gap-8 lg:grid-cols-12 lg:items-center">
        <div className="space-y-4 lg:col-span-5">
          <h2 className="fc-head">Un comprobante, no una discusión.</h2>
          <p className="fc-lead">
            Ambos firman el acuerdo. El estado queda guardado: pendiente,
            aceptado o completado.
          </p>
        </div>
        <div
          className="fc-panel lg:col-span-7"
          style={{ background: "var(--field)", color: "var(--field-ink)" }}
        >
          <div className="mb-4 flex items-center justify-between gap-3">
            <span className="text-[var(--step-small)] text-white/50">
              Ejemplo
            </span>
            <span
              className="fc-chip"
              style={{ background: "#2d6a4f33", color: "#95d5b2" }}
            >
              Pendiente
            </span>
          </div>
          <p className="fc-head text-[clamp(1.75rem,3vw,2.25rem)]">
            iPhone 12 — La Ramada
          </p>
          <p className="mt-2 text-white/60">Seña Bs 500 · retiro domingo</p>
        </div>
      </section>

      <section className="overflow-hidden rounded-[16px] border border-[var(--line)]">
        {[
          {
            title: "Creá el apartado",
            body: "Ítem, seña y datos del comprador.",
          },
          {
            title: "El comprador confirma",
            body: "Acepta con su wallet y queda registrado.",
          },
          {
            title: "Compartí el comprobante",
            body: "Un link con el estado, sin pelear por chat.",
          },
        ].map((band, i) => (
          <div
            key={band.title}
            className="grid gap-2 border-b border-[var(--line)] px-5 py-8 last:border-b-0 sm:grid-cols-12 sm:items-center sm:px-8"
            style={{
              background: i === 1 ? "rgba(255,217,220,0.08)" : "transparent",
            }}
          >
            <h3 className="fc-head text-[clamp(1.5rem,3vw,2.4rem)] sm:col-span-8">
              {band.title}
            </h3>
            <p className="fc-muted sm:col-span-4 sm:text-right">{band.body}</p>
          </div>
        ))}
      </section>
    </div>
  );
}

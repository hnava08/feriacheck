import Image from "next/image";
import Link from "next/link";

export default function HomePage() {
  return (
    <div className="space-y-24">
      {/* Hero — sentence is the layout */}
      <section className="fc-rise min-h-[70dvh] flex flex-col justify-center gap-10">
        <h1 className="fc-display">
          <span className="inline">Tu seña</span>{" "}
          <span
            className="fc-shutter relative mx-1 inline-block align-middle overflow-hidden rounded-[10px]"
            style={{
              width: "1.7em",
              height: "0.85em",
              verticalAlign: "-0.08em",
            }}
          >
            <Image
              src="/brand/santacruz.jpg"
              alt="Santa Cruz de la Sierra"
              fill
              priority
              className="object-cover"
              sizes="200px"
            />
          </span>{" "}
          <span className="inline">queda en cadena.</span>
        </h1>

        <p className="fc-lead fc-rise-delay max-w-xl">
          FeriaCheck convierte “te lo aparto” en un comprobante verificable en
          Solana. Creá, aceptá y compartí la prueba — pensado para ferias de
          Santa Cruz.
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

      {/* Product fragment as proof of the sentence */}
      <section className="grid gap-8 lg:grid-cols-12 lg:items-center">
        <div className="space-y-4 lg:col-span-5">
          <h2 className="fc-head">Un comprobante, no una discusión.</h2>
          <p className="fc-lead">
            Vendedor y comprador firman con Phantom. El estado vive on-chain:
            pendiente, aceptado, completado.
          </p>
        </div>
        <div
          className="fc-panel lg:col-span-7"
          data-ui
          style={{ background: "var(--field)", color: "var(--field-ink)" }}
        >
          <div className="mb-4 flex items-center justify-between gap-3">
            <span className="text-[var(--step-small)] uppercase tracking-[0.08em] text-white/50">
              Comprobante
            </span>
            <span className="fc-chip" style={{ background: "#2d6a4f33", color: "#95d5b2" }}>
              Pendiente
            </span>
          </div>
          <p className="font-[family-name:var(--font-display)] text-3xl tracking-tight">
            iPhone 12 — La Ramada
          </p>
          <p className="mt-2 text-white/60">Seña Bs 500,00 · retiro domingo</p>
          <div className="mt-6 grid gap-3 border-t border-white/10 pt-4 text-[var(--step-small)] sm:grid-cols-2">
            <div>
              <p className="text-white/45">Vendedor</p>
              <p className="fc-mono mt-1">7xK…m9Q</p>
            </div>
            <div>
              <p className="text-white/45">Comprador</p>
              <p className="fc-mono mt-1">3pL…a2R</p>
            </div>
          </div>
        </div>
      </section>

      {/* Bands — three sentences */}
      <section className="overflow-hidden rounded-[16px] border border-[var(--line)]">
        {[
          {
            title: "Creá el apartado en segundos.",
            body: "Ítem, seña en Bs y wallet del comprador.",
          },
          {
            title: "El comprador confirma con Phantom.",
            body: "Una firma. Queda registrado en Devnet.",
          },
          {
            title: "Compartí el link del comprobante.",
            body: "Cualquiera verifica el estado sin WhatsApp.",
          },
        ].map((band, i) => (
          <div
            key={band.title}
            className="grid gap-2 border-b border-[var(--line)] px-5 py-8 last:border-b-0 sm:grid-cols-12 sm:items-center sm:px-8"
            style={{
              background:
                i === 1 ? "rgba(255,217,220,0.08)" : "transparent",
            }}
          >
            <h3 className="fc-head text-[clamp(1.5rem,3vw,2.4rem)] sm:col-span-8">
              {band.title}
            </h3>
            <p className="fc-muted sm:col-span-4 sm:text-right">{band.body}</p>
          </div>
        ))}
      </section>

      {/* Visual strip */}
      <section className="relative overflow-hidden rounded-[16px]">
        <div className="relative aspect-[16/7] w-full">
          <Image
            src="/brand/feria.jpg"
            alt="Calle de mercado en Bolivia"
            fill
            className="object-cover object-[center_30%]"
            sizes="(max-width: 1024px) 100vw, 960px"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg)] via-transparent to-transparent" />
        </div>
        <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-10">
          <p className="fc-head max-w-lg text-white">
            Hecho para la feria. Listo para la cadena.
          </p>
          <Link href="/create" className="fc-btn mt-5 inline-flex">
            Empezar ahora
          </Link>
        </div>
      </section>
    </div>
  );
}

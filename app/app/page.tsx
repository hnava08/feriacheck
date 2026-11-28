import Link from "next/link";

export default function HomePage() {
  return (
    <div className="space-y-8">
      <section className="space-y-3">
        <p className="text-sm font-medium uppercase tracking-wide text-[var(--fc-muted)]">
          Santa Cruz · Solana Devnet
        </p>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          FeriaCheck
        </h1>
        <p className="max-w-xl text-lg text-[var(--fc-muted)]">
          Convertí “te lo aparto” en un comprobante verificable. Creá la seña,
          el comprador acepta, y cualquiera puede ver el estado on-chain.
        </p>
      </section>

      <section className="flex flex-wrap gap-3">
        <Link
          href="/create"
          className="rounded-md bg-[var(--fc-accent)] px-4 py-2.5 text-sm font-medium text-white hover:opacity-90"
        >
          Crear apartado
        </Link>
        <Link
          href="/holds"
          className="rounded-md border border-[var(--fc-line)] bg-[var(--fc-surface)] px-4 py-2.5 text-sm font-medium hover:bg-white"
        >
          Mis apartados
        </Link>
      </section>

      <ol className="grid gap-3 text-sm text-[var(--fc-muted)] sm:grid-cols-3">
        <li className="rounded-md border border-[var(--fc-line)] bg-[var(--fc-surface)] p-4">
          <span className="font-medium text-[var(--fc-ink)]">1. Crear</span>
          <p className="mt-1">Ítem, monto de seña y wallet del comprador.</p>
        </li>
        <li className="rounded-md border border-[var(--fc-line)] bg-[var(--fc-surface)] p-4">
          <span className="font-medium text-[var(--fc-ink)]">2. Aceptar</span>
          <p className="mt-1">El comprador confirma con su Phantom.</p>
        </li>
        <li className="rounded-md border border-[var(--fc-line)] bg-[var(--fc-surface)] p-4">
          <span className="font-medium text-[var(--fc-ink)]">3. Comprobar</span>
          <p className="mt-1">Link público `/proof/[id]` para compartir.</p>
        </li>
      </ol>
    </div>
  );
}

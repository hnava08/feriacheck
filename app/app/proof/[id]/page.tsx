"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { feriaCheckClient, MOCK_HOLD } from "@/lib/client";
import {
  HOLD_STATUS_LABEL,
  explorerAddressUrl,
  type HoldAccount,
} from "@/lib/feriacheck";

export default function ProofPage() {
  const params = useParams<{ id: string }>();
  const id = params?.id ?? "";
  const [hold, setHold] = useState<HoldAccount | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [usingMock, setUsingMock] = useState(false);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      if (!id) return;
      setError(null);
      setUsingMock(false);
      try {
        const data = await feriaCheckClient.fetchHold(id);
        if (!cancelled) setHold(data);
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Error al cargar");
          setHold({ ...MOCK_HOLD, publicKey: id });
          setUsingMock(true);
        }
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, [id]);

  if (!hold) {
    return <p className="fc-muted">Cargando comprobante…</p>;
  }

  return (
    <div className="fc-rise mx-auto max-w-2xl space-y-8">
      <header className="space-y-2">
        <p className="text-[var(--step-small)] uppercase tracking-[0.12em] text-[var(--muted)]">
          Comprobante FeriaCheck
        </p>
        <h1 className="fc-head">{hold.itemTitle}</h1>
      </header>

      {error ? (
        <p
          className="rounded-[var(--radius)] px-3 py-2 text-sm"
          style={{ background: "rgba(255,217,220,0.12)", color: "var(--accent)" }}
        >
          {error}
          {usingMock ? " Mostrando mock para maquetar." : ""}
        </p>
      ) : null}

      <article
        className="space-y-6 rounded-[16px] p-6 sm:p-8"
        style={{ background: "var(--field)", color: "var(--field-ink)" }}
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="fc-chip">{HOLD_STATUS_LABEL[hold.status]}</span>
          <span className="text-2xl font-medium tracking-tight">
            {(Number(hold.depositAmount) / 100).toFixed(2)} Bs
          </span>
        </div>

        <p className="text-lg text-white/70">
          {hold.itemDescription || "Sin detalle"}
        </p>

        <dl className="grid gap-4 border-t border-white/10 pt-5 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-white/45">Vendedor</dt>
            <dd className="fc-mono mt-1">{hold.seller}</dd>
          </div>
          <div>
            <dt className="text-white/45">Comprador</dt>
            <dd className="fc-mono mt-1">{hold.buyer}</dd>
          </div>
        </dl>

        <a
          href={explorerAddressUrl(hold.publicKey)}
          target="_blank"
          rel="noreferrer"
          className="inline-flex min-h-11 items-center font-medium text-[var(--accent)] underline-offset-4 hover:underline"
        >
          Ver en Solana Explorer
        </a>
      </article>
    </div>
  );
}

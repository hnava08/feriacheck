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
    return (
      <p className="text-sm text-[var(--fc-muted)]">Cargando comprobante…</p>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm uppercase tracking-wide text-[var(--fc-muted)]">
          Comprobante FeriaCheck
        </p>
        <h1 className="mt-1 text-2xl font-semibold">{hold.itemTitle}</h1>
      </div>

      {error && (
        <p className="rounded-md bg-[#fff7ed] px-3 py-2 text-sm text-[var(--fc-warn)]">
          {error}
          {usingMock ? " Mostrando mock para maquetar." : ""}
        </p>
      )}

      <article className="space-y-4 rounded-md border border-[var(--fc-line)] bg-[var(--fc-surface)] p-6 shadow-sm">
        <dl className="grid gap-3 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-[var(--fc-muted)]">Estado</dt>
            <dd className="font-medium">{HOLD_STATUS_LABEL[hold.status]}</dd>
          </div>
          <div>
            <dt className="text-[var(--fc-muted)]">Seña</dt>
            <dd className="font-medium">
              {(Number(hold.depositAmount) / 100).toFixed(2)} Bs
            </dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="text-[var(--fc-muted)]">Detalle</dt>
            <dd>{hold.itemDescription || "—"}</dd>
          </div>
          <div>
            <dt className="text-[var(--fc-muted)]">Vendedor</dt>
            <dd className="break-all font-mono text-xs">{hold.seller}</dd>
          </div>
          <div>
            <dt className="text-[var(--fc-muted)]">Comprador</dt>
            <dd className="break-all font-mono text-xs">{hold.buyer}</dd>
          </div>
        </dl>

        <a
          href={explorerAddressUrl(hold.publicKey)}
          target="_blank"
          rel="noreferrer"
          className="inline-block text-sm font-medium text-[var(--fc-accent)] hover:underline"
        >
          Ver en Solana Explorer →
        </a>
      </article>
    </div>
  );
}

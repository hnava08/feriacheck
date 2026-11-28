"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useWallet } from "@solana/wallet-adapter-react";
import { feriaCheckClient } from "@/lib/client";
import {
  HOLD_STATUS_LABEL,
  type HoldAccount,
  HoldStatus,
} from "@/lib/feriacheck";
import { EmptyState } from "@/components/EmptyState";

export default function HoldsPage() {
  const { publicKey, connected } = useWallet();
  const [holds, setHolds] = useState<HoldAccount[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      setError(null);
      if (!connected || !publicKey) {
        setHolds([]);
        setLoading(false);
        return;
      }
      setLoading(true);
      try {
        const list = await feriaCheckClient.listHoldsForWallet(
          publicKey.toBase58()
        );
        if (!cancelled) setHolds(list);
      } catch (err) {
        if (!cancelled) {
          setHolds([]);
          setError(
            err instanceof Error
              ? err.message
              : "No pudimos cargar tus apartados."
          );
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, [connected, publicKey]);

  return (
    <div className="fc-rise space-y-8">
      <header className="space-y-3">
        <h1 className="fc-head">Mis apartados</h1>
        <p className="fc-lead max-w-md">
          Los que creaste o te pidieron confirmar.
        </p>
      </header>

      {!connected ? (
        <EmptyState
          title="Conectá tu wallet"
          body="Así vemos los apartados vinculados a tu cuenta."
        />
      ) : null}

      {connected && loading ? (
        <p className="fc-muted" role="status">
          Cargando…
        </p>
      ) : null}

      {connected && error ? (
        <p className="fc-notice" role="status">
          {error}
        </p>
      ) : null}

      {connected && !loading && !error && holds.length === 0 ? (
        <EmptyState
          title="Todavía no hay nada acá"
          body="Cuando crees un apartado, aparece en esta lista."
          actionHref="/create"
          actionLabel="Crear apartado"
        />
      ) : null}

      <ul className="m-0 list-none p-0">
        {holds.map((h) => (
          <li key={String(h.publicKey)} className="fc-row">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="m-0 text-lg font-semibold tracking-tight">
                {h.itemTitle}
              </h2>
              <span className="fc-chip">{HOLD_STATUS_LABEL[h.status]}</span>
            </div>
            {h.itemDescription ? (
              <p className="mt-1 mb-0 text-[var(--muted)]">{h.itemDescription}</p>
            ) : null}
            <div className="mt-3 flex flex-wrap items-center gap-4 text-sm">
              <span>
                Seña{" "}
                <strong>
                  {(Number(h.depositAmount) / 100).toFixed(2)} Bs
                </strong>
              </span>
              <Link
                href={`/proof/${h.publicKey}`}
                className="font-semibold text-[var(--accent)] underline-offset-2 hover:underline"
              >
                Ver comprobante
              </Link>
              {h.status === HoldStatus.Pending ? (
                <span className="text-[var(--step-small)] text-[var(--muted)]">
                  Esperando confirmación
                </span>
              ) : null}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

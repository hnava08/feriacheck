"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useWallet } from "@solana/wallet-adapter-react";
import { feriaCheckClient, MOCK_HOLD } from "@/lib/client";
import {
  HOLD_STATUS_LABEL,
  type HoldAccount,
  HoldStatus,
} from "@/lib/feriacheck";

export default function HoldsPage() {
  const { publicKey, connected } = useWallet();
  const [holds, setHolds] = useState<HoldAccount[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [usingMock, setUsingMock] = useState(false);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      setError(null);
      setUsingMock(false);
      if (!connected || !publicKey) {
        setHolds([]);
        return;
      }
      try {
        const list = await feriaCheckClient.listHoldsForWallet(
          publicKey.toBase58()
        );
        if (!cancelled) setHolds(list);
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Error al listar");
          setHolds([MOCK_HOLD]);
          setUsingMock(true);
        }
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
        <p className="fc-lead max-w-xl">
          Como vendedor o comprador. Conectá Phantom en Devnet.
        </p>
      </header>

      {!connected ? (
        <p className="fc-panel fc-muted">Conectá tu wallet para ver apartados.</p>
      ) : null}

      {error ? (
        <p
          className="rounded-[var(--radius)] px-3 py-2 text-sm"
          style={{ background: "rgba(255,217,220,0.12)", color: "var(--accent)" }}
        >
          {error}
          {usingMock ? " Mostrando mock para maquetar UI." : ""}
        </p>
      ) : null}

      <ul className="space-y-3">
        {holds.map((h) => (
          <li key={String(h.publicKey)} className="fc-panel">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="text-xl font-medium tracking-tight">
                  {h.itemTitle}
                </h2>
                <p className="mt-1 text-[var(--muted)]">{h.itemDescription}</p>
              </div>
              <span className="fc-chip">{HOLD_STATUS_LABEL[h.status]}</span>
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-4 text-sm">
              <span>
                Seña{" "}
                <strong>
                  {(Number(h.depositAmount) / 100).toFixed(2)} Bs
                </strong>
              </span>
              <Link
                href={`/proof/${h.publicKey}`}
                className="font-medium text-[var(--accent)] underline-offset-4 hover:underline"
              >
                Ver comprobante
              </Link>
              {h.status === HoldStatus.Pending ? (
                <span className="text-[var(--step-small)] text-[var(--muted)]">
                  Esperando aceptación
                </span>
              ) : null}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

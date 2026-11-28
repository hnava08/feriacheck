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
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Mis apartados</h1>
        <p className="mt-1 text-[var(--fc-muted)]">
          Como vendedor o comprador. Conectá Phantom en Devnet.
        </p>
      </div>

      {!connected && (
        <p className="rounded-md border border-[var(--fc-line)] bg-[var(--fc-surface)] px-4 py-3 text-sm">
          Conectá tu wallet para ver apartados.
        </p>
      )}

      {error && (
        <p className="rounded-md bg-[#fff7ed] px-3 py-2 text-sm text-[var(--fc-warn)]">
          {error}
          {usingMock ? " Mostrando mock para maquetar UI." : ""}
        </p>
      )}

      <ul className="space-y-3">
        {holds.map((h) => (
          <li
            key={String(h.publicKey)}
            className="rounded-md border border-[var(--fc-line)] bg-[var(--fc-surface)] p-4"
          >
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <h2 className="font-medium">{h.itemTitle}</h2>
                <p className="mt-1 text-sm text-[var(--fc-muted)]">
                  {h.itemDescription}
                </p>
              </div>
              <span
                className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                  h.status === HoldStatus.Completed
                    ? "bg-[var(--fc-accent-soft)] text-[var(--fc-accent)]"
                    : "bg-[#f5f0e8] text-[var(--fc-muted)]"
                }`}
              >
                {HOLD_STATUS_LABEL[h.status]}
              </span>
            </div>
            <div className="mt-3 flex flex-wrap gap-3 text-sm">
              <span>
                Seña:{" "}
                <strong>
                  {(Number(h.depositAmount) / 100).toFixed(2)} Bs
                </strong>
              </span>
              <Link
                href={`/proof/${h.publicKey}`}
                className="font-medium text-[var(--fc-accent)] hover:underline"
              >
                Ver comprobante →
              </Link>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

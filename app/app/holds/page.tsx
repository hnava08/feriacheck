"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useWallet } from "@solana/wallet-adapter-react";
import { HoldCard } from "@/components/HoldCard";
import { demoListAll } from "@/lib/demoStore";
import { type HoldAccount } from "@/lib/feriacheck";
import { useFeriaCheck } from "@/lib/useFeriaCheck";

export default function HoldsPage() {
  const { connected } = useWallet();
  const { client, demo, wallet } = useFeriaCheck();
  const [holds, setHolds] = useState<HoldAccount[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [showAllDemo, setShowAllDemo] = useState(false);

  const load = useCallback(async () => {
    setError(null);
    if (!connected || !wallet) {
      setHolds(demo && showAllDemo ? demoListAll() : []);
      return;
    }
    try {
      const list = await client.listHoldsForWallet(wallet);
      setHolds(list);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error al listar");
      setHolds([]);
    }
  }, [client, connected, demo, showAllDemo, wallet]);

  useEffect(() => {
    void load();
  }, [load]);

  async function runAction(
    id: string,
    action: (pda: string) => Promise<string>
  ) {
    setBusyId(id);
    setError(null);
    try {
      await action(id);
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Acción fallida");
    } finally {
      setBusyId(null);
    }
  }

  return (
    <div className="fc-rise space-y-8">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-3">
          <p className="fc-kicker">Paso 2–3</p>
          <h1 className="fc-head">Mis apartados</h1>
          <p className="fc-lead max-w-xl">
            Aceptá la seña, marcá entregado o cancelá si sigue pendiente.
          </p>
        </div>
        <Link href="/create" className="fc-btn">
          Nuevo apartado
        </Link>
      </header>

      {!connected ? (
        <div className="fc-panel space-y-3">
          <p className="fc-muted">
            Conectá tu wallet para ver tus apartados como vendedor o comprador.
          </p>
          {demo ? (
            <button
              type="button"
              className="fc-btn fc-btn--ghost"
              onClick={() => setShowAllDemo((v) => !v)}
            >
              {showAllDemo ? "Ocultar ejemplo" : "Ver apartado de ejemplo"}
            </button>
          ) : null}
        </div>
      ) : null}

      {error ? (
        <p
          className="rounded-[var(--radius)] px-3 py-2 text-sm"
          style={{ background: "var(--warm-soft)", color: "var(--warm)" }}
          role="alert"
        >
          {error}
        </p>
      ) : null}

      {connected && holds.length === 0 ? (
        <div className="fc-panel space-y-4">
          <p className="fc-muted">Todavía no tenés apartados con esta wallet.</p>
          <Link href="/create" className="fc-btn inline-flex">
            Crear el primero
          </Link>
        </div>
      ) : null}

      <ul className="fc-hold-list">
        {holds.map((h) => (
          <HoldCard
            key={String(h.publicKey)}
            hold={h}
            wallet={wallet}
            busy={busyId === h.publicKey}
            onAccept={() => runAction(h.publicKey, (id) => client.acceptHold(id))}
            onComplete={() =>
              runAction(h.publicKey, (id) => client.completeHold(id))
            }
            onCancel={() => runAction(h.publicKey, (id) => client.cancelHold(id))}
          />
        ))}
      </ul>
    </div>
  );
}

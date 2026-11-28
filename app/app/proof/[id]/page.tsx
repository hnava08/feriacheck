"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { StatusChip } from "@/components/StatusChip";
import { MOCK_HOLD } from "@/lib/client";
import { explorerAddressUrl, type HoldAccount } from "@/lib/feriacheck";
import { formatBs, formatUnix, shortKey } from "@/lib/format";
import { useFeriaCheck } from "@/lib/useFeriaCheck";

export default function ProofPage() {
  const params = useParams<{ id: string }>();
  const id = params?.id ?? "";
  const { client, demo } = useFeriaCheck();
  const [hold, setHold] = useState<HoldAccount | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      if (!id) return;
      setError(null);
      try {
        const data = await client.fetchHold(id);
        if (!cancelled) {
          if (data) setHold(data);
          else if (id === "demo") setHold({ ...MOCK_HOLD, publicKey: "demo" });
          else {
            setHold(null);
            setError("No encontramos ese comprobante.");
          }
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Error al cargar");
          if (id === "demo") setHold({ ...MOCK_HOLD, publicKey: "demo" });
          else setHold(null);
        }
      }
    }
    void load();
    return () => {
      cancelled = true;
    };
  }, [client, id]);

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  if (!hold && !error) {
    return <p className="fc-muted">Cargando comprobante…</p>;
  }

  if (!hold) {
    return (
      <div className="fc-rise mx-auto max-w-lg space-y-4">
        <h1 className="fc-head">Comprobante no encontrado</h1>
        <p className="fc-muted">{error}</p>
        <Link href="/holds" className="fc-btn inline-flex">
          Ir a mis apartados
        </Link>
      </div>
    );
  }

  return (
    <div className="fc-rise mx-auto max-w-2xl space-y-8">
      <header className="space-y-3">
        <p className="fc-kicker">Comprobante público</p>
        <h1 className="fc-head">{hold.itemTitle}</h1>
        <p className="fc-lead">
          Cualquiera con este link puede verificar el estado
          {demo ? " (demo local)" : " on-chain"}.
        </p>
      </header>

      {error ? (
        <p
          className="rounded-[var(--radius)] px-3 py-2 text-sm"
          style={{ background: "var(--warm-soft)", color: "var(--warm)" }}
        >
          {error}
        </p>
      ) : null}

      <article
        className="space-y-6 rounded-[20px] p-6 sm:p-8"
        style={{ background: "var(--field)", color: "var(--field-ink)" }}
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <StatusChip status={hold.status} dark />
          <span className="font-[family-name:var(--font-display)] text-3xl tracking-tight">
            {formatBs(hold.depositAmount)}
          </span>
        </div>

        <p className="text-lg text-white/70">
          {hold.itemDescription || "Sin detalle"}
        </p>

        <dl className="grid gap-4 border-t border-white/10 pt-5 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-white/45">Vendedor</dt>
            <dd className="fc-mono mt-1" title={hold.seller}>
              {shortKey(hold.seller, 6, 6)}
            </dd>
          </div>
          <div>
            <dt className="text-white/45">Comprador</dt>
            <dd className="fc-mono mt-1" title={hold.buyer}>
              {shortKey(hold.buyer, 6, 6)}
            </dd>
          </div>
          <div>
            <dt className="text-white/45">Creado</dt>
            <dd className="mt-1">{formatUnix(hold.createdAt)}</dd>
          </div>
          <div>
            <dt className="text-white/45">Hold ID</dt>
            <dd className="mt-1">{String(hold.holdId)}</dd>
          </div>
        </dl>

        <div className="flex flex-wrap gap-3 border-t border-white/10 pt-5">
          <button type="button" className="fc-btn fc-btn--on-dark" onClick={copyLink}>
            {copied ? "Link copiado" : "Copiar link"}
          </button>
          {hold.publicKey !== "demo" ? (
            <a
              href={explorerAddressUrl(hold.publicKey)}
              target="_blank"
              rel="noreferrer"
              className="fc-btn fc-btn--ghost-on-dark"
            >
              Ver en Explorer
            </a>
          ) : null}
        </div>
      </article>

      <p className="text-[var(--step-small)] text-[var(--muted)]">
        Estados: Pendiente → Aceptado → Completado (o Cancelado si sigue
        pendiente). La seña es un registro; el MVP no hace escrow.
      </p>
    </div>
  );
}

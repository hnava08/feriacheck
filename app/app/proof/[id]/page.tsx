"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { feriaCheckClient } from "@/lib/client";
import {
  HOLD_STATUS_LABEL,
  explorerAddressUrl,
  type HoldAccount,
} from "@/lib/feriacheck";
import { Toast, type ToastState } from "@/components/Toast";
import { EmptyState } from "@/components/EmptyState";

export default function ProofPage() {
  const params = useParams<{ id: string }>();
  const id = params?.id ?? "";
  const [hold, setHold] = useState<HoldAccount | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState<ToastState>(null);
  const closeToast = useCallback(() => setToast(null), []);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      if (!id) return;
      setLoading(true);
      setError(null);
      setHold(null);
      try {
        const data = await feriaCheckClient.fetchHold(id);
        if (!cancelled) {
          if (!data) setError("No encontramos este comprobante.");
          else setHold(data);
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : "No pudimos cargar el comprobante."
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
  }, [id]);

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setToast({ kind: "success", message: "Link copiado." });
    } catch {
      setToast({
        kind: "error",
        message: "No se pudo copiar. Usá la barra de dirección.",
      });
    }
  }

  if (loading) {
    return <p className="fc-muted">Cargando comprobante…</p>;
  }

  if (error || !hold) {
    return (
      <div className="fc-rise space-y-6">
        <EmptyState
          title="Comprobante no disponible"
          body={error ?? "Revisá el link o creá un apartado nuevo."}
          actionHref="/create"
          actionLabel="Crear apartado"
        />
        <Link href="/holds" className="fc-nav-link text-[var(--step-small)]">
          Ir a mis apartados
        </Link>
      </div>
    );
  }

  return (
    <div className="fc-rise mx-auto max-w-2xl space-y-8">
      <header className="space-y-2">
        <p className="text-[var(--step-small)] text-[var(--muted)]">
          Comprobante
        </p>
        <h1 className="fc-head">{hold.itemTitle}</h1>
      </header>

      <article className="fc-proof space-y-5">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <span className="fc-chip">{HOLD_STATUS_LABEL[hold.status]}</span>
          <span className="text-xl font-semibold tracking-tight">
            {(Number(hold.depositAmount) / 100).toFixed(2)} Bs
          </span>
        </div>

        {hold.itemDescription ? (
          <p className="m-0 text-[var(--muted)]">{hold.itemDescription}</p>
        ) : null}

        <dl className="m-0 grid gap-4 text-sm sm:grid-cols-2">
          <div>
            <dt className="fc-muted">Vendedor</dt>
            <dd className="fc-mono mt-1">{hold.seller}</dd>
          </div>
          <div>
            <dt className="fc-muted">Comprador</dt>
            <dd className="fc-mono mt-1">{hold.buyer}</dd>
          </div>
        </dl>

        <div className="fc-share-row pt-1">
          <button type="button" className="fc-btn" onClick={copyLink}>
            Copiar link
          </button>
          <a
            href={explorerAddressUrl(hold.publicKey)}
            target="_blank"
            rel="noreferrer"
            className="fc-btn fc-btn--ghost"
          >
            Ver en la red
          </a>
        </div>
      </article>

      <Toast toast={toast} onClose={closeToast} />
    </div>
  );
}

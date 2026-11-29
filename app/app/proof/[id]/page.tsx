"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Comprobante } from "@/components/Comprobante";
import { MOCK_HOLD } from "@/lib/client";
import { explorerAddressUrl, type HoldAccount } from "@/lib/feriacheck";
import { useFeriaCheck } from "@/lib/useFeriaCheck";

export default function ProofPage() {
  const params = useParams<{ id: string }>();
  const id = params?.id ?? "";
  const { client } = useFeriaCheck();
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
    <div className="fc-rise mx-auto max-w-lg space-y-8">
      <header className="space-y-3 text-center">
        <p className="fc-kicker">Comprobante público</p>
        <h1 className="fc-head">Verificación de seña</h1>
        <p className="fc-lead mx-auto max-w-md">
          Cualquiera con este link puede ver el estado del apartado.
        </p>
      </header>

      {error ? (
        <p
          className="rounded-[var(--radius)] px-3 py-2 text-sm text-center"
          style={{ background: "var(--warm-soft)", color: "var(--warm)" }}
        >
          {error}
        </p>
      ) : null}

      <Comprobante hold={hold} className="fc-recibo--page" />

      <div className="fc-recibo-actions">
        <button type="button" className="fc-btn" onClick={copyLink}>
          {copied ? "Link copiado" : "Copiar link"}
        </button>
        {hold.publicKey !== "demo" ? (
          <a
            href={explorerAddressUrl(hold.publicKey)}
            target="_blank"
            rel="noreferrer"
            className="fc-btn fc-btn--ghost"
          >
            Ver en Explorer
          </a>
        ) : null}
      </div>

      <div className="fc-proof-legend">
        <ol className="fc-proof-legend__steps" aria-label="Estados del apartado">
          <li>Pendiente</li>
          <li>Aceptado</li>
          <li>Completado</li>
        </ol>
        <p>
          Si sigue pendiente, el vendedor puede cancelar.
          <span>La seña es un registro · no se mueve plata.</span>
        </p>
      </div>
    </div>
  );
}

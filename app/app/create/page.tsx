"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { PublicKey } from "@solana/web3.js";
import { useWallet } from "@solana/wallet-adapter-react";
import {
  DESCRIPTION_MAX,
  TITLE_MAX,
  getHoldPda,
  getProgramId,
} from "@/lib/feriacheck";
import { useFeriaCheck } from "@/lib/useFeriaCheck";

export default function CreatePage() {
  const { connected, publicKey } = useWallet();
  const { client, demo } = useFeriaCheck();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [buyer, setBuyer] = useState("");
  const [depositBs, setDepositBs] = useState("50");
  const [holdId, setHoldId] = useState(() => String(Date.now() % 1_000_000));
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const [createdPda, setCreatedPda] = useState<string | null>(null);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setCreatedPda(null);

    if (!connected || !publicKey) {
      setError("Conectá Phantom (Devnet) primero.");
      return;
    }

    const titleTrim = title.trim();
    const buyerTrim = buyer.trim();
    if (!titleTrim) {
      setError("Indicá el ítem del apartado.");
      return;
    }

    try {
      new PublicKey(buyerTrim);
    } catch {
      setError("La wallet del comprador no es una pubkey válida.");
      return;
    }

    const depositAmount = Math.round(parseFloat(depositBs || "0") * 100);
    if (!Number.isFinite(depositAmount) || depositAmount <= 0) {
      setError("La seña debe ser mayor a 0 Bs.");
      return;
    }

    setPending(true);
    try {
      await client.createHold({
        holdId: Number(holdId),
        buyer: buyerTrim,
        itemTitle: titleTrim,
        itemDescription: description.trim(),
        depositAmount,
      });
      const [pda] = getHoldPda(getProgramId(), publicKey, Number(holdId));
      setCreatedPda(pda.toBase58());
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error al crear");
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="fc-rise mx-auto max-w-xl space-y-8">
      <header className="space-y-3">
        <p className="fc-kicker">Paso 1 · Vendedor</p>
        <h1 className="fc-head">Crear apartado</h1>
        <p className="fc-lead">
          Registrá la seña del ítem. En el MVP{" "}
          <strong className="font-semibold text-[var(--ink)]">no se mueve plata</strong>
          : queda el comprobante
          {demo ? " (demo local)" : " en Devnet"}.
        </p>
      </header>

      {!connected ? (
        <div className="fc-banner">
          Conectá Phantom arriba a la derecha para firmar como vendedor.
        </div>
      ) : null}

      {createdPda ? (
        <div
          className="fc-panel space-y-4"
          style={{
            background: "var(--accent-soft)",
            borderColor: "color-mix(in oklab, var(--accent) 25%, transparent)",
          }}
        >
          <h2 className="text-xl font-semibold tracking-tight">Apartado listo</h2>
          <p className="fc-muted">
            Compartí el comprobante con el comprador para que acepte la seña.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href={`/proof/${createdPda}`} className="fc-btn">
              Abrir comprobante
            </Link>
            <Link href="/holds" className="fc-btn fc-btn--ghost">
              Mis apartados
            </Link>
            <button
              type="button"
              className="fc-btn fc-btn--ghost"
              onClick={() => {
                setCreatedPda(null);
                setTitle("");
                setDescription("");
                setBuyer("");
                setHoldId(String(Date.now() % 1_000_000));
              }}
            >
              Crear otro
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={onSubmit} className="fc-panel space-y-5">
          <div>
            <label className="fc-label" htmlFor="title">
              ¿Qué estás apartando?
            </label>
            <input
              id="title"
              required
              maxLength={TITLE_MAX}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Ej. iPhone 12 — La Ramada"
              className="fc-field"
            />
            <p className="mt-1 text-[var(--step-small)] text-[var(--muted)]">
              {title.length}/{TITLE_MAX}
            </p>
          </div>

          <div>
            <label className="fc-label" htmlFor="description">
              Condiciones (opcional)
            </label>
            <textarea
              id="description"
              maxLength={DESCRIPTION_MAX}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              placeholder="Día de retiro, puesto, detalles de la seña"
              className="fc-field"
            />
          </div>

          <div>
            <label className="fc-label" htmlFor="buyer">
              Wallet del comprador
            </label>
            <input
              id="buyer"
              required
              value={buyer}
              onChange={(e) => setBuyer(e.target.value)}
              placeholder="Pubkey Solana"
              className="fc-field fc-mono"
              spellCheck={false}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="fc-label" htmlFor="deposit">
                Seña (Bs)
              </label>
              <input
                id="deposit"
                required
                type="number"
                min="0.01"
                step="0.01"
                value={depositBs}
                onChange={(e) => setDepositBs(e.target.value)}
                className="fc-field"
              />
            </div>
            <div>
              <label className="fc-label" htmlFor="holdId">
                Hold ID
              </label>
              <input
                id="holdId"
                required
                type="number"
                min="0"
                value={holdId}
                onChange={(e) => setHoldId(e.target.value)}
                className="fc-field"
              />
              <p className="mt-1 text-[var(--step-small)] text-[var(--muted)]">
                Identificador único con tu wallet.
              </p>
            </div>
          </div>

          {error ? (
            <p
              className="rounded-[var(--radius)] px-3 py-2 text-sm"
              style={{ background: "var(--warm-soft)", color: "var(--warm)" }}
              role="alert"
            >
              {error}
            </p>
          ) : null}

          <button type="submit" disabled={pending} className="fc-btn w-full sm:w-auto">
            {pending ? "Creando…" : "Crear apartado"}
          </button>
        </form>
      )}
    </div>
  );
}

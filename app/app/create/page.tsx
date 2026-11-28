"use client";

import { useState, type FormEvent } from "react";
import { useWallet } from "@solana/wallet-adapter-react";
import { DESCRIPTION_MAX, TITLE_MAX } from "@/lib/feriacheck";
import { feriaCheckClient } from "@/lib/client";

export default function CreatePage() {
  const { publicKey, connected } = useWallet();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [buyer, setBuyer] = useState("");
  const [depositBs, setDepositBs] = useState("50");
  const [holdId, setHoldId] = useState("1");
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    if (!connected || !publicKey) {
      setError("Conectá Phantom (Devnet) primero.");
      return;
    }
    setPending(true);
    try {
      const depositAmount = Math.round(parseFloat(depositBs || "0") * 100);
      const sig = await feriaCheckClient.createHold({
        holdId: Number(holdId),
        buyer: buyer.trim(),
        itemTitle: title.trim(),
        itemDescription: description.trim(),
        depositAmount,
      });
      alert(`Tx (cuando esté integrado): ${sig}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error al crear");
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="fc-rise mx-auto max-w-xl space-y-8">
      <header className="space-y-3">
        <h1 className="fc-head">Crear apartado</h1>
        <p className="fc-lead">
          Como vendedor: registrá la seña. En el MVP no mueve plata — deja el
          comprobante on-chain.
        </p>
      </header>

      <form onSubmit={onSubmit} className="fc-panel space-y-5">
        <div>
          <label className="fc-label" htmlFor="title">
            Ítem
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
        </div>

        <div>
          <label className="fc-label" htmlFor="description">
            Detalle
          </label>
          <textarea
            id="description"
            maxLength={DESCRIPTION_MAX}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={3}
            placeholder="Condiciones de la seña / retiro"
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
              min="0"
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
              Temporal hasta el esquema final de Steven.
            </p>
          </div>
        </div>

        {error ? (
          <p
            className="rounded-[var(--radius)] px-3 py-2 text-sm"
            style={{ background: "rgba(255,217,220,0.15)", color: "var(--accent)" }}
            role="alert"
          >
            {error}
          </p>
        ) : null}

        <button type="submit" disabled={pending} className="fc-btn w-full sm:w-auto">
          {pending ? "Creando…" : "Crear en Devnet"}
        </button>
      </form>
    </div>
  );
}

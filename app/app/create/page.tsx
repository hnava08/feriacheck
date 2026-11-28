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
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Crear apartado</h1>
        <p className="mt-1 text-[var(--fc-muted)]">
          Como vendedor: registrá la seña del ítem. No mueve plata on-chain en
          el MVP; solo deja el comprobante.
        </p>
      </div>

      <form
        onSubmit={onSubmit}
        className="space-y-4 rounded-md border border-[var(--fc-line)] bg-[var(--fc-surface)] p-5"
      >
        <label className="block space-y-1 text-sm">
          <span className="font-medium">Ítem</span>
          <input
            required
            maxLength={TITLE_MAX}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Ej. iPhone 12 — La Ramada"
            className="w-full rounded-md border border-[var(--fc-line)] bg-white px-3 py-2"
          />
        </label>

        <label className="block space-y-1 text-sm">
          <span className="font-medium">Detalle</span>
          <textarea
            maxLength={DESCRIPTION_MAX}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={3}
            placeholder="Condiciones de la seña / retiro"
            className="w-full rounded-md border border-[var(--fc-line)] bg-white px-3 py-2"
          />
        </label>

        <label className="block space-y-1 text-sm">
          <span className="font-medium">Wallet del comprador</span>
          <input
            required
            value={buyer}
            onChange={(e) => setBuyer(e.target.value)}
            placeholder="Pubkey Solana del comprador"
            className="w-full rounded-md border border-[var(--fc-line)] bg-white px-3 py-2 font-mono text-xs"
          />
        </label>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block space-y-1 text-sm">
            <span className="font-medium">Seña (Bs)</span>
            <input
              required
              type="number"
              min="0"
              step="0.01"
              value={depositBs}
              onChange={(e) => setDepositBs(e.target.value)}
              className="w-full rounded-md border border-[var(--fc-line)] bg-white px-3 py-2"
            />
          </label>
          <label className="block space-y-1 text-sm">
            <span className="font-medium">Hold ID</span>
            <input
              required
              type="number"
              min="0"
              value={holdId}
              onChange={(e) => setHoldId(e.target.value)}
              className="w-full rounded-md border border-[var(--fc-line)] bg-white px-3 py-2"
            />
            <span className="text-xs text-[var(--fc-muted)]">
              Temporal hasta que Steven defina el id on-chain.
            </span>
          </label>
        </div>

        {error && (
          <p className="rounded-md bg-[#fef2f2] px-3 py-2 text-sm text-[var(--fc-warn)]">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={pending}
          className="rounded-md bg-[var(--fc-accent)] px-4 py-2.5 text-sm font-medium text-white disabled:opacity-60"
        >
          {pending ? "Creando…" : "Crear en Devnet"}
        </button>
      </form>
    </div>
  );
}

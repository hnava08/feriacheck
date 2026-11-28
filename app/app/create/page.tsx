"use client";

import { useCallback, useState, type FormEvent } from "react";
import { useWallet } from "@solana/wallet-adapter-react";
import { DESCRIPTION_MAX, TITLE_MAX } from "@/lib/feriacheck";
import { feriaCheckClient } from "@/lib/client";
import { Toast, type ToastState } from "@/components/Toast";

export default function CreatePage() {
  const { publicKey, connected } = useWallet();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [buyer, setBuyer] = useState("");
  const [depositBs, setDepositBs] = useState("");
  const [fieldError, setFieldError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const [toast, setToast] = useState<ToastState>(null);
  const closeToast = useCallback(() => setToast(null), []);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setFieldError(null);

    if (!connected || !publicKey) {
      setToast({
        kind: "error",
        message: "Conectá tu wallet para crear un apartado.",
      });
      return;
    }

    if (!title.trim()) {
      setFieldError("Escribí qué estás apartando.");
      return;
    }

    const trimmedBuyer = buyer.trim();
    if (trimmedBuyer.length < 32) {
      setFieldError("Revisá la dirección de la wallet del comprador.");
      return;
    }

    const depositAmount = Math.round(parseFloat(depositBs || "0") * 100);
    if (!depositBs || !Number.isFinite(depositAmount) || depositAmount < 0) {
      setFieldError("Indicá el monto de la seña en bolivianos.");
      return;
    }

    setPending(true);
    try {
      await feriaCheckClient.createHold({
        holdId: Math.floor(Date.now() / 1000) % 1_000_000_000,
        buyer: trimmedBuyer,
        itemTitle: title.trim(),
        itemDescription: description.trim(),
        depositAmount,
      });
      setToast({
        kind: "success",
        message: "Apartado creado. Ya podés compartirlo.",
      });
      setTitle("");
      setDescription("");
      setBuyer("");
      setDepositBs("");
    } catch (err) {
      setToast({
        kind: "error",
        message:
          err instanceof Error
            ? err.message
            : "No se pudo crear el apartado. Probá de nuevo.",
      });
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="fc-rise mx-auto max-w-xl space-y-8">
      <header className="space-y-3">
        <h1 className="fc-head">Crear apartado</h1>
        <p className="fc-lead">
          Registrá la seña del ítem. El comprador después lo confirma con su
          wallet.
        </p>
      </header>

      {!connected ? (
        <p className="fc-notice" role="status">
          Conectá tu wallet arriba a la derecha para continuar.
        </p>
      ) : null}

      <form onSubmit={onSubmit} className="fc-panel fc-form" noValidate>
        <div>
          <label className="fc-label" htmlFor="title">
            ¿Qué apartás?
          </label>
          <input
            id="title"
            required
            maxLength={TITLE_MAX}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Ej. iPhone 12 — La Ramada"
            className="fc-field"
            autoComplete="off"
          />
          {title.length > TITLE_MAX - 12 ? (
            <p className="fc-hint">
              {title.length}/{TITLE_MAX}
            </p>
          ) : null}
        </div>

        <div>
          <label className="fc-label" htmlFor="description">
            Detalle{" "}
            <span className="font-normal opacity-70">(opcional)</span>
          </label>
          <textarea
            id="description"
            maxLength={DESCRIPTION_MAX}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={3}
            placeholder="Condiciones, lugar de retiro, horario…"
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
            onChange={(e) => {
              setBuyer(e.target.value);
              setFieldError(null);
            }}
            placeholder="Pegá la dirección"
            className="fc-field fc-mono"
            aria-invalid={fieldError?.includes("wallet") ? true : undefined}
            spellCheck={false}
          />
        </div>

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
            inputMode="decimal"
            value={depositBs}
            onChange={(e) => {
              setDepositBs(e.target.value);
              setFieldError(null);
            }}
            placeholder="0.00"
            className="fc-field"
          />
        </div>

        {fieldError ? (
          <p className="fc-hint" style={{ color: "var(--danger)" }} role="alert">
            {fieldError}
          </p>
        ) : null}

        <button
          type="submit"
          disabled={pending || !connected}
          className="fc-btn"
        >
          {pending ? "Creando…" : "Crear apartado"}
        </button>
      </form>

      <Toast toast={toast} onClose={closeToast} />
    </div>
  );
}

"use client";

import Link from "next/link";
import {
  HoldStatus,
  type HoldAccount,
} from "@/lib/feriacheck";
import { formatBs, formatUnix, shortKey } from "@/lib/format";
import { StatusChip } from "@/components/StatusChip";

type HoldCardProps = {
  hold: HoldAccount;
  wallet: string | null;
  busy?: boolean;
  onAccept?: () => void;
  onComplete?: () => void;
  onCancel?: () => void;
};

export function HoldCard({
  hold,
  wallet,
  busy,
  onAccept,
  onComplete,
  onCancel,
}: HoldCardProps) {
  const isSeller = !!wallet && wallet === hold.seller;
  const isBuyer = !!wallet && wallet === hold.buyer;

  return (
    <li className="fc-panel space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0 space-y-1">
          <h2 className="text-xl font-medium tracking-tight">{hold.itemTitle}</h2>
          <p className="text-[var(--muted)]">
            {hold.itemDescription || "Sin detalle"}
          </p>
        </div>
        <StatusChip status={hold.status} />
      </div>

      <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-[var(--muted)]">
        <span>
          Seña <strong className="text-[var(--ink)]">{formatBs(hold.depositAmount)}</strong>
        </span>
        <span>Creado {formatUnix(hold.createdAt)}</span>
        <span className="fc-mono" title={hold.seller}>
          Vendedor {shortKey(hold.seller)}
        </span>
        <span className="fc-mono" title={hold.buyer}>
          Comprador {shortKey(hold.buyer)}
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-3 border-t border-[var(--line)] pt-4">
        <Link
          href={`/proof/${hold.publicKey}`}
          className="font-medium text-[var(--accent)] underline-offset-4 hover:underline"
        >
          Ver comprobante
        </Link>

        {isBuyer && hold.status === HoldStatus.Pending && onAccept ? (
          <button
            type="button"
            className="fc-btn"
            disabled={busy}
            onClick={onAccept}
          >
            Aceptar seña
          </button>
        ) : null}

        {isSeller && hold.status === HoldStatus.Accepted && onComplete ? (
          <button
            type="button"
            className="fc-btn"
            disabled={busy}
            onClick={onComplete}
          >
            Marcar entregado
          </button>
        ) : null}

        {isSeller && hold.status === HoldStatus.Pending && onCancel ? (
          <button
            type="button"
            className="fc-btn fc-btn--ghost"
            disabled={busy}
            onClick={onCancel}
          >
            Cancelar
          </button>
        ) : null}
      </div>
    </li>
  );
}

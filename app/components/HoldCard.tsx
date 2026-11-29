"use client";

import Link from "next/link";
import {
  HOLD_STATUS_LABEL,
  HoldStatus,
  type HoldAccount,
} from "@/lib/feriacheck";
import { formatBs, formatReceiptDate } from "@/lib/format";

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
  const nro = String(hold.holdId).padStart(4, "0");
  const statusLabel = HOLD_STATUS_LABEL[hold.status] ?? "Pendiente";
  const statusKey =
    hold.status === HoldStatus.Accepted
      ? "accepted"
      : hold.status === HoldStatus.Completed
        ? "completed"
        : hold.status === HoldStatus.Cancelled
          ? "cancelled"
          : "pending";

  return (
    <li
      className="fc-hold-ticket"
      data-status={statusKey}
    >
      <div className="fc-hold-ticket__stub">
        <p className="fc-hold-ticket__brand">FeriaCheck</p>
        <p className="fc-hold-ticket__nro">Nº {nro}</p>
        <p className="fc-hold-ticket__stub-status">{statusLabel}</p>
      </div>

      <div className="fc-hold-ticket__body">
        <div className="fc-hold-ticket__top">
          <div className="min-w-0">
            <p className="fc-hold-ticket__lbl">Apartado</p>
            <h2 className="fc-hold-ticket__title">{hold.itemTitle}</h2>
          </div>
          <p className="fc-hold-ticket__amount">{formatBs(hold.depositAmount)}</p>
        </div>

        <div className="fc-hold-ticket__meta">
          <div>
            <p className="fc-hold-ticket__lbl">Fecha</p>
            <p>{formatReceiptDate(hold.createdAt)}</p>
          </div>
        </div>

        <div className="fc-hold-ticket__actions">
          <Link
            href={`/proof/${hold.publicKey}`}
            className="fc-hold-ticket__link"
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
      </div>
    </li>
  );
}

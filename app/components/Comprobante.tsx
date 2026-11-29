"use client";

import { useEffect, useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { Logo } from "@/components/Logo";
import {
  HOLD_STATUS_LABEL,
  HoldStatus,
  type HoldAccount,
} from "@/lib/feriacheck";
import { formatBs, formatReceiptDate, shortKey } from "@/lib/format";

type ComprobanteProps = {
  hold: Pick<
    HoldAccount,
    | "holdId"
    | "itemTitle"
    | "itemDescription"
    | "depositAmount"
    | "seller"
    | "buyer"
    | "status"
    | "createdAt"
    | "publicKey"
  >;
  place?: string;
  className?: string;
  statusOverride?: HoldStatus;
  statusLabelOverride?: string;
  /** Si no se pasa, se arma /proof/{publicKey} con el origen actual */
  proofUrl?: string;
};

function buildProofPath(publicKey: string): string {
  return publicKey ? `/proof/${publicKey}` : "/create";
}

/**
 * Comprobante de seña — papel de feria / ticket térmico + QR.
 */
export function Comprobante({
  hold,
  place = "Feria · Santa Cruz de la Sierra",
  className = "",
  statusOverride,
  statusLabelOverride,
  proofUrl,
}: ComprobanteProps) {
  const status = statusOverride ?? hold.status;
  const statusLabel =
    statusLabelOverride ?? HOLD_STATUS_LABEL[status] ?? "Pendiente";
  const nro = String(hold.holdId).padStart(4, "0");
  const path = buildProofPath(hold.publicKey);

  const [qrValue, setQrValue] = useState(proofUrl ?? path);

  useEffect(() => {
    if (proofUrl) {
      setQrValue(proofUrl);
      return;
    }
    if (typeof window !== "undefined") {
      setQrValue(`${window.location.origin}${path}`);
    }
  }, [path, proofUrl]);

  return (
    <article
      className={`fc-recibo ${className}`.trim()}
      data-status={
        status === HoldStatus.Accepted
          ? "accepted"
          : status === HoldStatus.Completed
            ? "completed"
            : status === HoldStatus.Cancelled
              ? "cancelled"
              : "pending"
      }
    >
      <div className="fc-recibo__perforation" aria-hidden />

      <header className="fc-recibo__brand">
        <Logo size={28} className="fc-recibo__logo" />
        <div className="fc-recibo__brand-meta">
          <p className="fc-recibo__doc">Comprobante de seña</p>
          <p className="fc-recibo__nro">Nº {nro}</p>
        </div>
      </header>

      <p className="fc-recibo__place">{place}</p>

      <div className="fc-recibo__rule" aria-hidden />

      <section className="fc-recibo__block">
        <div className="fc-recibo__field">
          <span className="fc-recibo__lbl">Fecha</span>
          <span className="fc-recibo__val fc-recibo__val--date">
            {formatReceiptDate(hold.createdAt)}
          </span>
        </div>
        <div className="fc-recibo__field">
          <span className="fc-recibo__lbl">Ítem</span>
          <span className="fc-recibo__val fc-recibo__val--title">
            {hold.itemTitle}
          </span>
        </div>
        {hold.itemDescription ? (
          <div className="fc-recibo__field">
            <span className="fc-recibo__lbl">Detalle</span>
            <span className="fc-recibo__val fc-recibo__val--mute">
              {hold.itemDescription}
            </span>
          </div>
        ) : null}
      </section>

      <div className="fc-recibo__rule fc-recibo__rule--dash" aria-hidden />

      <section className="fc-recibo__amount">
        <span className="fc-recibo__lbl">Seña</span>
        <strong>{formatBs(hold.depositAmount)}</strong>
      </section>

      <div className="fc-recibo__rule fc-recibo__rule--dash" aria-hidden />

      <section className="fc-recibo__parties">
        <div className="fc-recibo__field">
          <span className="fc-recibo__lbl">Vendedor</span>
          <span className="fc-recibo__val fc-recibo__val--mono" title={hold.seller}>
            {shortKey(hold.seller, 6, 6)}
          </span>
        </div>
        <div className="fc-recibo__field">
          <span className="fc-recibo__lbl">Comprador</span>
          <span className="fc-recibo__val fc-recibo__val--mono" title={hold.buyer}>
            {shortKey(hold.buyer, 6, 6)}
          </span>
        </div>
      </section>

      <div className="fc-recibo__stamp-wrap" aria-hidden>
        <span className="fc-recibo__stamp">{statusLabel}</span>
      </div>

      <div className="fc-recibo__rule" aria-hidden />

      <footer className="fc-recibo__foot">
        <p>Escaneá el código para verificar este comprobante.</p>
        <div className="fc-recibo__qr">
          <QRCodeSVG
            value={qrValue}
            size={112}
            level="M"
            marginSize={0}
            bgColor="transparent"
            fgColor="#1a1814"
            aria-label="Código QR del comprobante"
          />
        </div>
      </footer>

      <div className="fc-recibo__perforation fc-recibo__perforation--bottom" aria-hidden />
    </article>
  );
}

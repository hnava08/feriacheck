import { HoldStatus, HOLD_STATUS_LABEL } from "./feriacheck";

/** deposit_amount on-chain = Bs × 100 */
export function formatBs(amount: number | bigint): string {
  return `${(Number(amount) / 100).toFixed(2)} Bs`;
}

export function shortKey(key: string, head = 4, tail = 4): string {
  if (!key || key.length <= head + tail + 1) return key;
  return `${key.slice(0, head)}…${key.slice(-tail)}`;
}

export function formatUnix(ts: number | bigint): string {
  const d = new Date(Number(ts) * 1000);
  return d.toLocaleString("es-BO", {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

/** Fecha compacta para el comprobante (estilo ticket) */
export function formatReceiptDate(ts: number | bigint): string {
  const d = new Date(Number(ts) * 1000);
  const dd = String(d.getDate()).padStart(2, "0");
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const yyyy = d.getFullYear();
  const hh = String(d.getHours()).padStart(2, "0");
  const min = String(d.getMinutes()).padStart(2, "0");
  return `${dd}/${mm}/${yyyy}  ${hh}:${min}`;
}

export function statusTone(status: HoldStatus): {
  label: string;
  bg: string;
  fg: string;
} {
  const label = HOLD_STATUS_LABEL[status];
  switch (status) {
    case HoldStatus.Pending:
      return { label, bg: "var(--warm-soft)", fg: "var(--warm)" };
    case HoldStatus.Accepted:
      return { label, bg: "var(--accent-soft)", fg: "var(--accent)" };
    case HoldStatus.Completed:
      return { label, bg: "color-mix(in oklab, var(--ink) 8%, transparent)", fg: "var(--ink)" };
    case HoldStatus.Cancelled:
      return { label, bg: "color-mix(in oklab, var(--muted) 16%, transparent)", fg: "var(--muted)" };
    default:
      return { label, bg: "var(--accent-soft)", fg: "var(--accent)" };
  }
}

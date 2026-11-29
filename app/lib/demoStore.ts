/**
 * Almacén local para demo de jurados / UI.
 * Misma firma que el cliente on-chain; Harold puede apagarlo con NEXT_PUBLIC_DEMO_MODE=false.
 */

import {
  HoldStatus,
  getHoldPda,
  getProgramId,
  type CreateHoldInput,
  type HoldAccount,
} from "./feriacheck";

const STORAGE_KEY = "feriacheck.demo.holds.v3";

function canUseStorage(): boolean {
  return typeof window !== "undefined" && !!window.localStorage;
}

function readAll(): HoldAccount[] {
  if (!canUseStorage()) return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return seedIfEmpty([]);
    const parsed = JSON.parse(raw) as HoldAccount[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeAll(holds: HoldAccount[]) {
  if (!canUseStorage()) return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(holds));
}

function seedIfEmpty(holds: HoldAccount[]): HoldAccount[] {
  if (holds.length > 0) return holds;
  // Wallets de ejemplo (base58 válidas) — no usar WSOL (So1111…) en UI
  const seller = "HN7cABqLq46Es1jh92dQQisAq662SmxELLLsHHe4YWrH";
  const buyer = "vines1vzrYbzLMRdu58ou5XTby4qAqVRLmqo36NKPTg";
  const holdId = 14;
  let publicKey = "demo-hold-seed";
  try {
    publicKey = getHoldPda(getProgramId(), seller, holdId)[0].toBase58();
  } catch {
    /* keep fallback */
  }
  const seed: HoldAccount = {
    publicKey,
    holdId,
    seller,
    buyer,
    itemTitle: "iPhone 12",
    itemDescription: "Retiro domingo en el puesto. Seña acordada en feria.",
    depositAmount: 50000,
    status: HoldStatus.Pending,
    createdAt: Math.floor(Date.now() / 1000) - 60 * 60 * 26,
    bump: 255,
  };
  writeAll([seed]);
  return [seed];
}

export function demoListAll(): HoldAccount[] {
  return readAll();
}

export function demoFetch(holdPda: string): HoldAccount | null {
  const all = readAll();
  if (holdPda === "demo") return all[0] ?? null;
  return all.find((h) => h.publicKey === holdPda) ?? null;
}

export function demoListForWallet(wallet: string): HoldAccount[] {
  return readAll().filter((h) => h.seller === wallet || h.buyer === wallet);
}

export function demoCreate(
  input: CreateHoldInput & { seller: string }
): { signature: string; hold: HoldAccount } {
  const holdId = Number(input.holdId);
  const [pda, bump] = getHoldPda(getProgramId(), input.seller, holdId);
  const existing = readAll();
  if (existing.some((h) => h.publicKey === pda.toBase58())) {
    throw new Error("Ya existe un apartado con ese Hold ID para este vendedor.");
  }
  const hold: HoldAccount = {
    publicKey: pda.toBase58(),
    holdId,
    seller: input.seller,
    buyer: input.buyer.trim(),
    itemTitle: input.itemTitle.trim(),
    itemDescription: input.itemDescription.trim(),
    depositAmount: Number(input.depositAmount),
    status: HoldStatus.Pending,
    createdAt: Math.floor(Date.now() / 1000),
    bump,
  };
  writeAll([hold, ...existing]);
  return { signature: `demo-create-${hold.publicKey.slice(0, 8)}`, hold };
}

function mutateStatus(
  holdPda: string,
  next: HoldStatus,
  guard: (h: HoldAccount) => void
): string {
  const all = readAll();
  const idx = all.findIndex((h) => h.publicKey === holdPda);
  if (idx < 0) throw new Error("Apartado no encontrado.");
  const hold = { ...all[idx] };
  guard(hold);
  hold.status = next;
  all[idx] = hold;
  writeAll(all);
  return `demo-${HoldStatus[next].toLowerCase()}-${holdPda.slice(0, 8)}`;
}

export function demoAccept(holdPda: string, buyer: string): string {
  return mutateStatus(holdPda, HoldStatus.Accepted, (h) => {
    if (h.status !== HoldStatus.Pending) {
      throw new Error("Solo se puede aceptar si está Pendiente.");
    }
    if (h.buyer !== buyer) {
      throw new Error("Solo el comprador registrado puede aceptar.");
    }
  });
}

export function demoComplete(holdPda: string, seller: string): string {
  return mutateStatus(holdPda, HoldStatus.Completed, (h) => {
    if (h.status !== HoldStatus.Accepted) {
      throw new Error("Solo se puede completar si está Aceptado.");
    }
    if (h.seller !== seller) {
      throw new Error("Solo el vendedor puede marcar entregado.");
    }
  });
}

export function demoCancel(holdPda: string, seller: string): string {
  return mutateStatus(holdPda, HoldStatus.Cancelled, (h) => {
    if (h.status !== HoldStatus.Pending) {
      throw new Error("Solo se puede cancelar si sigue Pendiente.");
    }
    if (h.seller !== seller) {
      throw new Error("Solo el vendedor puede cancelar.");
    }
  });
}

export function demoClear(): void {
  if (!canUseStorage()) return;
  window.localStorage.removeItem(STORAGE_KEY);
}

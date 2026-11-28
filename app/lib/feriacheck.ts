/**
 * Contrato compartido FeriaCheck (front ↔ on-chain).
 * Harold unifica si Steven/David divergen. No cambiar sin avisar.
 */

export const HOLD_SEED = "hold";

export enum HoldStatus {
  Pending = 0,
  Accepted = 1,
  Completed = 2,
  Cancelled = 3,
}

export const HOLD_STATUS_LABEL: Record<HoldStatus, string> = {
  [HoldStatus.Pending]: "Pendiente",
  [HoldStatus.Accepted]: "Aceptado",
  [HoldStatus.Completed]: "Completado",
  [HoldStatus.Cancelled]: "Cancelado",
};

/** Límites alineados con el programa */
export const TITLE_MAX = 64;
export const DESCRIPTION_MAX = 256;

export type HoldAccount = {
  publicKey: string;
  holdId: number | bigint;
  seller: string;
  buyer: string;
  itemTitle: string;
  itemDescription: string;
  /** Monto en unidades enteras (ej. bolivianos × 100). No mueve SOL. */
  depositAmount: number | bigint;
  status: HoldStatus;
  createdAt: number | bigint;
  bump: number;
};

export type CreateHoldInput = {
  holdId: number | bigint;
  buyer: string;
  itemTitle: string;
  itemDescription: string;
  depositAmount: number | bigint;
};

/**
 * Stubs de integración — Harold los conecta al IDL/Program ID real.
 * David puede UI contra estas firmas.
 */
export type FeriaCheckClient = {
  createHold: (input: CreateHoldInput) => Promise<string>;
  acceptHold: (holdPda: string) => Promise<string>;
  completeHold: (holdPda: string) => Promise<string>;
  cancelHold: (holdPda: string) => Promise<string>;
  fetchHold: (holdPda: string) => Promise<HoldAccount | null>;
  listHoldsForWallet: (wallet: string) => Promise<HoldAccount[]>;
};

export function getProgramId(): string {
  return process.env.NEXT_PUBLIC_PROGRAM_ID ?? "";
}

export function getRpcUrl(): string {
  return (
    process.env.NEXT_PUBLIC_RPC_URL ?? "https://api.devnet.solana.com"
  );
}

export function explorerAddressUrl(address: string): string {
  return `https://explorer.solana.com/address/${address}?cluster=devnet`;
}

export function explorerTxUrl(signature: string): string {
  return `https://explorer.solana.com/tx/${signature}?cluster=devnet`;
}

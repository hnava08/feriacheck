/**
 * Contrato compartido FeriaCheck (front ↔ on-chain).
 * Harold unifica si Steven/David divergen. No cambiar sin avisar.
 */

import { PublicKey } from "@solana/web3.js";

export const HOLD_SEED = "hold";

/** Placeholder hasta deploy Devnet de Steven — actualizar en .env.local */
export const DEFAULT_PROGRAM_ID =
  "DZ4KvFVXq8eikPmHg2vhNYAUecWGck7vCKhipKcBTwX2";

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
  return process.env.NEXT_PUBLIC_PROGRAM_ID || DEFAULT_PROGRAM_ID;
}

export function getRpcUrl(): string {
  return (
    process.env.NEXT_PUBLIC_RPC_URL ?? "https://api.devnet.solana.com"
  );
}

/** PDA: seeds = ["hold", seller, hold_id_le_bytes] */
export function getHoldPda(
  programId: PublicKey | string,
  seller: PublicKey | string,
  holdId: number | bigint | string
): [PublicKey, number] {
  const program =
    typeof programId === "string" ? new PublicKey(programId) : programId;
  const sellerKey = typeof seller === "string" ? new PublicKey(seller) : seller;
  // Uint8Array para que funcione en browser (sin depender de Buffer de Node)
  const buf = new Uint8Array(8);
  new DataView(buf.buffer).setBigUint64(0, BigInt(holdId.toString()), true);
  return PublicKey.findProgramAddressSync(
    [new TextEncoder().encode(HOLD_SEED), sellerKey.toBuffer(), buf],
    program
  );
}

export function explorerAddressUrl(address: string): string {
  return `https://explorer.solana.com/address/${address}?cluster=devnet`;
}

export function explorerTxUrl(signature: string): string {
  return `https://explorer.solana.com/tx/${signature}?cluster=devnet`;
}

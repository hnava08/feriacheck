/**
 * Cliente FeriaCheck.
 *
 * - DEMO: localStorage (NEXT_PUBLIC_DEMO_MODE !== "false")
 * - CHAIN: IDL + Program ID Devnet (Harold)
 *
 * Apagar demo: NEXT_PUBLIC_DEMO_MODE=false en app/.env.local
 */

import type { Connection } from "@solana/web3.js";
import type {
  CreateHoldInput,
  FeriaCheckClient,
  HoldAccount,
} from "./feriacheck";
import { HoldStatus } from "./feriacheck";
import {
  createChainClient,
  defaultConnection,
  type ChainWallet,
} from "./anchorClient";
import {
  demoAccept,
  demoCancel,
  demoComplete,
  demoCreate,
  demoFetch,
  demoListForWallet,
} from "./demoStore";

export function isDemoMode(): boolean {
  return process.env.NEXT_PUBLIC_DEMO_MODE !== "false";
}

export type CreateClientOpts = {
  actorPubkey: string | null;
  connection?: Connection | null;
  wallet?: ChainWallet | null;
};

/**
 * Cliente ligado a la wallet del actor.
 * En chain, hace falta connection + wallet adapter (signers).
 */
export function createFeriaCheckClient(opts: CreateClientOpts): FeriaCheckClient {
  const { actorPubkey, connection, wallet } = opts;

  if (!isDemoMode()) {
    const conn = connection ?? defaultConnection();
    const w: ChainWallet = wallet ?? {
      publicKey: null,
      signTransaction: async (tx) => tx,
      signAllTransactions: async (txs) => txs,
    };
    return createChainClient(conn, w);
  }

  return {
    async createHold(input: CreateHoldInput): Promise<string> {
      if (!actorPubkey) throw new Error("Conectá tu wallet para crear el apartado.");
      const { signature } = demoCreate({ ...input, seller: actorPubkey });
      return signature;
    },
    async acceptHold(holdPda: string): Promise<string> {
      if (!actorPubkey) throw new Error("Conectá tu wallet para aceptar.");
      return demoAccept(holdPda, actorPubkey);
    },
    async completeHold(holdPda: string): Promise<string> {
      if (!actorPubkey) throw new Error("Conectá tu wallet para completar.");
      return demoComplete(holdPda, actorPubkey);
    },
    async cancelHold(holdPda: string): Promise<string> {
      if (!actorPubkey) throw new Error("Conectá tu wallet para cancelar.");
      return demoCancel(holdPda, actorPubkey);
    },
    async fetchHold(holdPda: string): Promise<HoldAccount | null> {
      return demoFetch(holdPda);
    },
    async listHoldsForWallet(walletAddr: string): Promise<HoldAccount[]> {
      return demoListForWallet(walletAddr);
    },
  };
}

/** @deprecated Preferí createFeriaCheckClient({...}). */
export const feriaCheckClient: FeriaCheckClient = createFeriaCheckClient({
  actorPubkey: null,
});

/** Solo para preview visual en el home (no es ruta pública). */
export const PREVIEW_HOLD: HoldAccount = {
  publicKey: "",
  holdId: 14,
  seller: "HN7cABqLq46Es1jh92dQQisAq662SmxELLLsHHe4YWrH",
  buyer: "vines1vzrYbzLMRdu58ou5XTby4qAqVRLmqo36NKPTg",
  itemTitle: "iPhone 12",
  itemDescription: "Retiro domingo en el puesto. Seña acordada en feria.",
  depositAmount: 50000,
  status: HoldStatus.Pending,
  createdAt: Math.floor(Date.now() / 1000) - 60 * 60 * 26,
  bump: 255,
};

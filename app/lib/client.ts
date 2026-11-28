/**
 * Cliente FeriaCheck.
 *
 * - DEMO (default): localStorage con las mismas firmas del contrato.
 * - CHAIN: stubs tipados para que Harold conecte IDL + Program ID real.
 *
 * Apagar demo: NEXT_PUBLIC_DEMO_MODE=false en app/.env.local
 */

import type {
  CreateHoldInput,
  FeriaCheckClient,
  HoldAccount,
} from "./feriacheck";
import { HoldStatus, getProgramId } from "./feriacheck";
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

const notReady = (action: string): never => {
  const id = getProgramId();
  throw new Error(
    id
      ? `FeriaCheckClient stub: implementá ${action} (Harold). IDL en app/lib/idl/feriacheck.json`
      : `Falta NEXT_PUBLIC_PROGRAM_ID. Steven debe desplegar y pegar el Program ID.`
  );
};

/** Cliente on-chain — Harold reemplaza los cuerpos */
const chainClient: FeriaCheckClient = {
  async createHold(_input: CreateHoldInput): Promise<string> {
    void _input;
    return notReady("createHold");
  },
  async acceptHold(_holdPda: string): Promise<string> {
    void _holdPda;
    return notReady("acceptHold");
  },
  async completeHold(_holdPda: string): Promise<string> {
    void _holdPda;
    return notReady("completeHold");
  },
  async cancelHold(_holdPda: string): Promise<string> {
    void _holdPda;
    return notReady("cancelHold");
  },
  async fetchHold(_holdPda: string): Promise<HoldAccount | null> {
    void _holdPda;
    return notReady("fetchHold");
  },
  async listHoldsForWallet(_wallet: string): Promise<HoldAccount[]> {
    void _wallet;
    return notReady("listHoldsForWallet");
  },
};

/**
 * Cliente ligado a la wallet del actor (necesario en demo para seller/buyer).
 * En chain real, el signer sale del wallet adapter dentro de cada método.
 */
export function createFeriaCheckClient(actorPubkey: string | null): FeriaCheckClient {
  if (!isDemoMode()) return chainClient;

  return {
    async createHold(input: CreateHoldInput): Promise<string> {
      if (!actorPubkey) throw new Error("Conectá Phantom para crear el apartado.");
      const { signature } = demoCreate({ ...input, seller: actorPubkey });
      return signature;
    },
    async acceptHold(holdPda: string): Promise<string> {
      if (!actorPubkey) throw new Error("Conectá Phantom para aceptar.");
      return demoAccept(holdPda, actorPubkey);
    },
    async completeHold(holdPda: string): Promise<string> {
      if (!actorPubkey) throw new Error("Conectá Phantom para completar.");
      return demoComplete(holdPda, actorPubkey);
    },
    async cancelHold(holdPda: string): Promise<string> {
      if (!actorPubkey) throw new Error("Conectá Phantom para cancelar.");
      return demoCancel(holdPda, actorPubkey);
    },
    async fetchHold(holdPda: string): Promise<HoldAccount | null> {
      return demoFetch(holdPda);
    },
    async listHoldsForWallet(wallet: string): Promise<HoldAccount[]> {
      return demoListForWallet(wallet);
    },
  };
}

/** @deprecated Preferí createFeriaCheckClient(wallet). Se mantiene para imports viejos. */
export const feriaCheckClient: FeriaCheckClient = createFeriaCheckClient(null);

/** Dato mock estático (comprobante de ejemplo / seed visual) */
export const MOCK_HOLD: HoldAccount = {
  publicKey: "demo",
  holdId: 1,
  seller: "11111111111111111111111111111111",
  buyer: "So11111111111111111111111111111111111111112",
  itemTitle: "iPhone 12 — Feria La Ramada",
  itemDescription: "Seña acordada en feria. Retiro domingo en el puesto.",
  depositAmount: 50000,
  status: HoldStatus.Pending,
  createdAt: Math.floor(Date.now() / 1000),
  bump: 255,
};

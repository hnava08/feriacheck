/**
 * Cliente FeriaCheck (stubs).
 * Harold: conectar con IDL en `app/lib/idl/feriacheck.json` + getHoldPda().
 * Programa: create_hold / accept_hold / complete_hold / cancel_hold.
 */

import type {
  CreateHoldInput,
  FeriaCheckClient,
  HoldAccount,
} from "./feriacheck";
import { HoldStatus, getProgramId } from "./feriacheck";

const notReady = (action: string): never => {
  const id = getProgramId();
  throw new Error(
    id
      ? `FeriaCheckClient stub: implementá ${action} (Harold).`
      : `Falta NEXT_PUBLIC_PROGRAM_ID. Steven debe desplegar y pegar el Program ID.`
  );
};

export const feriaCheckClient: FeriaCheckClient = {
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

/** Dato mock para que David pueda maquetar UI sin chain */
export const MOCK_HOLD: HoldAccount = {
  publicKey: "HoldPda11111111111111111111111111111111111",
  holdId: 1,
  seller: "Seller111111111111111111111111111111111111",
  buyer: "Buyer1111111111111111111111111111111111111",
  itemTitle: "iPhone 12 — Feria La Ramada",
  itemDescription: "Seña acordada, retiro domingo.",
  depositAmount: 50000, // Bs 500.00 si usamos ×100
  status: HoldStatus.Pending,
  createdAt: Math.floor(Date.now() / 1000),
  bump: 255,
};

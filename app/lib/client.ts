/**
 * Cliente FeriaCheck.
 * IDL: `app/lib/idl/feriacheck.json` · PDA: `getHoldPda()`.
 * Mientras no haya deploy real, las acciones fallan con mensaje de producto.
 */

import type {
  CreateHoldInput,
  FeriaCheckClient,
  HoldAccount,
} from "./feriacheck";
import { getProgramId } from "./feriacheck";

const notReady = (): never => {
  const id = getProgramId();
  throw new Error(
    id
      ? "No pudimos completar la acción. Probá de nuevo en unos segundos."
      : "La red todavía se está configurando. Volvé a intentar en un momento."
  );
};

export const feriaCheckClient: FeriaCheckClient = {
  async createHold(_input: CreateHoldInput): Promise<string> {
    void _input;
    return notReady();
  },
  async acceptHold(_holdPda: string): Promise<string> {
    void _holdPda;
    return notReady();
  },
  async completeHold(_holdPda: string): Promise<string> {
    void _holdPda;
    return notReady();
  },
  async cancelHold(_holdPda: string): Promise<string> {
    void _holdPda;
    return notReady();
  },
  async fetchHold(_holdPda: string): Promise<HoldAccount | null> {
    void _holdPda;
    return notReady();
  },
  async listHoldsForWallet(_wallet: string): Promise<HoldAccount[]> {
    void _wallet;
    return notReady();
  },
};

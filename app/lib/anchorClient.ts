/**
 * Cliente on-chain FeriaCheck (Harold).
 * Usa IDL + Program ID Devnet y la wallet del adapter.
 */

import { AnchorProvider, BN, Program, type Idl } from "@coral-xyz/anchor";
import {
  Connection,
  PublicKey,
  type ConfirmOptions,
  type Transaction,
  type VersionedTransaction,
} from "@solana/web3.js";
import idlJson from "@/lib/idl/feriacheck.json";
import {
  HoldStatus,
  getHoldPda,
  getProgramId,
  getRpcUrl,
  type CreateHoldInput,
  type FeriaCheckClient,
  type HoldAccount,
} from "@/lib/feriacheck";

export type ChainWallet = {
  publicKey: PublicKey | null;
  signTransaction: <T extends Transaction | VersionedTransaction>(
    tx: T
  ) => Promise<T>;
  signAllTransactions: <T extends Transaction | VersionedTransaction>(
    txs: T[]
  ) => Promise<T[]>;
};

type DecodedHold = {
  seller: PublicKey;
  buyer: PublicKey;
  itemTitle: string;
  itemDescription: string;
  depositAmount: BN | number;
  status: unknown;
  createdAt: BN | number;
  holdId: BN | number;
  bump: number;
};

type HoldAccountApi = {
  fetchNullable: (address: PublicKey) => Promise<DecodedHold | null>;
  all: (
    filters?: { memcmp: { offset: number; bytes: string } }[]
  ) => Promise<{ publicKey: PublicKey; account: DecodedHold }[]>;
};

type ProgramMethods = {
  createHold: (
    holdId: BN,
    itemTitle: string,
    itemDescription: string,
    depositAmount: BN
  ) => {
    accounts: (a: Record<string, PublicKey>) => {
      rpc: () => Promise<string>;
    };
  };
  acceptHold: () => {
    accounts: (a: Record<string, PublicKey>) => {
      rpc: () => Promise<string>;
    };
  };
  completeHold: () => {
    accounts: (a: Record<string, PublicKey>) => {
      rpc: () => Promise<string>;
    };
  };
  cancelHold: () => {
    accounts: (a: Record<string, PublicKey>) => {
      rpc: () => Promise<string>;
    };
  };
};

const idl = idlJson as Idl;
const confirmOpts: ConfirmOptions = {
  commitment: "confirmed",
  preflightCommitment: "confirmed",
};

function requireWallet(wallet: ChainWallet): asserts wallet is ChainWallet & {
  publicKey: PublicKey;
} {
  if (!wallet.publicKey) {
    throw new Error("Conectá tu wallet para continuar.");
  }
}

function mapStatus(raw: unknown): HoldStatus {
  if (typeof raw === "number") return raw as HoldStatus;
  if (raw && typeof raw === "object") {
    if ("pending" in raw) return HoldStatus.Pending;
    if ("accepted" in raw) return HoldStatus.Accepted;
    if ("completed" in raw) return HoldStatus.Completed;
    if ("cancelled" in raw) return HoldStatus.Cancelled;
  }
  return HoldStatus.Pending;
}

function toNum(v: unknown): number {
  if (typeof v === "number") return v;
  if (typeof v === "bigint") return Number(v);
  if (v && typeof v === "object" && "toNumber" in v) {
    return (v as BN).toNumber();
  }
  return Number(v);
}

function toHoldAccount(publicKey: PublicKey, acc: DecodedHold): HoldAccount {
  return {
    publicKey: publicKey.toBase58(),
    holdId: toNum(acc.holdId),
    seller: acc.seller.toBase58(),
    buyer: acc.buyer.toBase58(),
    itemTitle: acc.itemTitle,
    itemDescription: acc.itemDescription,
    depositAmount: toNum(acc.depositAmount),
    status: mapStatus(acc.status),
    createdAt: toNum(acc.createdAt),
    bump: acc.bump,
  };
}

function makeProgram(connection: Connection, wallet: ChainWallet): Program {
  requireWallet(wallet);
  // Browser wallet adapter ≠ NodeWallet; cast for AnchorProvider.
  const provider = new AnchorProvider(
    connection,
    wallet as unknown as ConstructorParameters<typeof AnchorProvider>[1],
    confirmOpts
  );
  const programId = new PublicKey(getProgramId());
  return new Program({ ...idl, address: programId.toBase58() } as Idl, provider);
}

function readOnlyProgram(connection: Connection): Program {
  const dummy = {
    publicKey: PublicKey.default,
    signTransaction: async <T extends Transaction | VersionedTransaction>(tx: T) =>
      tx,
    signAllTransactions: async <T extends Transaction | VersionedTransaction>(
      txs: T[]
    ) => txs,
  };
  return makeProgram(connection, dummy);
}

function holdApi(program: Program): HoldAccountApi {
  return (program.account as unknown as { hold: HoldAccountApi }).hold;
}

function methodsApi(program: Program): ProgramMethods {
  return program.methods as unknown as ProgramMethods;
}

export function createChainClient(
  connection: Connection,
  wallet: ChainWallet
): FeriaCheckClient {
  return {
    async createHold(input: CreateHoldInput): Promise<string> {
      requireWallet(wallet);
      const program = makeProgram(connection, wallet);
      const seller = wallet.publicKey;
      const buyer = new PublicKey(input.buyer);
      const holdId = new BN(input.holdId.toString());
      const [holdPda] = getHoldPda(program.programId, seller, input.holdId);

      return methodsApi(program)
        .createHold(
          holdId,
          input.itemTitle,
          input.itemDescription,
          new BN(input.depositAmount.toString())
        )
        .accounts({
          seller,
          buyer,
          hold: holdPda,
          systemProgram: new PublicKey("11111111111111111111111111111111"),
        })
        .rpc();
    },

    async acceptHold(holdPda: string): Promise<string> {
      requireWallet(wallet);
      const program = makeProgram(connection, wallet);
      return methodsApi(program)
        .acceptHold()
        .accounts({
          buyer: wallet.publicKey,
          hold: new PublicKey(holdPda),
        })
        .rpc();
    },

    async completeHold(holdPda: string): Promise<string> {
      requireWallet(wallet);
      const program = makeProgram(connection, wallet);
      return methodsApi(program)
        .completeHold()
        .accounts({
          seller: wallet.publicKey,
          hold: new PublicKey(holdPda),
        })
        .rpc();
    },

    async cancelHold(holdPda: string): Promise<string> {
      requireWallet(wallet);
      const program = makeProgram(connection, wallet);
      return methodsApi(program)
        .cancelHold()
        .accounts({
          seller: wallet.publicKey,
          hold: new PublicKey(holdPda),
        })
        .rpc();
    },

    async fetchHold(holdPda: string): Promise<HoldAccount | null> {
      try {
        const program = readOnlyProgram(connection);
        const pubkey = new PublicKey(holdPda);
        const acc = await holdApi(program).fetchNullable(pubkey);
        if (!acc) return null;
        return toHoldAccount(pubkey, acc);
      } catch {
        return null;
      }
    },

    async listHoldsForWallet(walletAddr: string): Promise<HoldAccount[]> {
      const program = readOnlyProgram(connection);
      const key = new PublicKey(walletAddr);
      const api = holdApi(program);
      const asSeller = await api.all([
        { memcmp: { offset: 8, bytes: key.toBase58() } },
      ]);
      const asBuyer = await api.all([
        { memcmp: { offset: 8 + 32, bytes: key.toBase58() } },
      ]);

      const map = new Map<string, HoldAccount>();
      for (const row of [...asSeller, ...asBuyer]) {
        map.set(row.publicKey.toBase58(), toHoldAccount(row.publicKey, row.account));
      }
      return Array.from(map.values()).sort(
        (a, b) => Number(b.createdAt) - Number(a.createdAt)
      );
    },
  };
}

export function defaultConnection(): Connection {
  return new Connection(getRpcUrl(), "confirmed");
}

"use client";

import { useMemo } from "react";
import { useConnection, useWallet } from "@solana/wallet-adapter-react";
import { createFeriaCheckClient, isDemoMode } from "./client";
import type { FeriaCheckClient } from "./feriacheck";

export function useFeriaCheck(): {
  client: FeriaCheckClient;
  demo: boolean;
  wallet: string | null;
} {
  const { connection } = useConnection();
  const { publicKey, signTransaction, signAllTransactions } = useWallet();
  const walletAddr = publicKey?.toBase58() ?? null;

  const client = useMemo((): FeriaCheckClient => {
    return createFeriaCheckClient({
      actorPubkey: walletAddr,
      connection,
      wallet:
        publicKey && signTransaction && signAllTransactions
          ? { publicKey, signTransaction, signAllTransactions }
          : null,
    });
  }, [connection, publicKey, signAllTransactions, signTransaction, walletAddr]);

  return { client, demo: isDemoMode(), wallet: walletAddr };
}

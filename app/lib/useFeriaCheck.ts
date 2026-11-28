"use client";

import { useMemo } from "react";
import { useWallet } from "@solana/wallet-adapter-react";
import { createFeriaCheckClient, isDemoMode } from "./client";
import type { FeriaCheckClient } from "./feriacheck";

export function useFeriaCheck(): {
  client: FeriaCheckClient;
  demo: boolean;
  wallet: string | null;
} {
  const { publicKey } = useWallet();
  const wallet = publicKey?.toBase58() ?? null;
  const client = useMemo(
    () => createFeriaCheckClient(wallet),
    [wallet]
  );
  return { client, demo: isDemoMode(), wallet };
}

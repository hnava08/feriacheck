"use client";

import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import {
  ConnectionProvider,
  WalletProvider as SolanaWalletProvider,
} from "@solana/wallet-adapter-react";
import { WalletModalProvider } from "@solana/wallet-adapter-react-ui";
import { WalletError, WalletNotReadyError } from "@solana/wallet-adapter-base";
import { PhantomWalletAdapter } from "@solana/wallet-adapter-phantom";
import { getRpcUrl } from "@/lib/feriacheck";

import "@solana/wallet-adapter-react-ui/styles.css";

/** Siempre envuelve con el contexto (evita errores SSR). Adapters solo en cliente. */
export function WalletProvider({ children }: { children: ReactNode }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const endpoint = useMemo(() => getRpcUrl(), []);
  const wallets = useMemo(
    () => (mounted ? [new PhantomWalletAdapter()] : []),
    [mounted]
  );

  // Next.js trata console.error como overlay en dev.
  // WalletNotReadyError = Phantom no instalada / aún cargando — no es un crash.
  const onError = useCallback((error: WalletError) => {
    if (error instanceof WalletNotReadyError) {
      console.warn(
        "Wallet no lista. Instalá o abrí Phantom e intentá de nuevo."
      );
      return;
    }
    console.warn("[wallet]", error.message || error.name);
  }, []);

  return (
    <ConnectionProvider endpoint={endpoint}>
      <SolanaWalletProvider
        wallets={wallets}
        autoConnect={false}
        onError={onError}
      >
        <WalletModalProvider>{children}</WalletModalProvider>
      </SolanaWalletProvider>
    </ConnectionProvider>
  );
}

"use client";

import { useCallback, useMemo, type ReactNode } from "react";
import {
  ConnectionProvider,
  WalletProvider as SolanaWalletProvider,
} from "@solana/wallet-adapter-react";
import { WalletModalProvider } from "@solana/wallet-adapter-react-ui";
import {
  type Adapter,
  WalletError,
  WalletNotReadyError,
} from "@solana/wallet-adapter-base";
import { PhantomWalletAdapter } from "@solana/wallet-adapter-phantom";
import { getRpcUrl } from "@/lib/feriacheck";

import "@solana/wallet-adapter-react-ui/styles.css";

/**
 * Chrome + extensión Phantom: modal normal.
 * Safari / móvil: el botón morado (WalletButton) — no redirigir a descargar acá.
 * (No usamos @solana-mobile/*: rompe el build y solo aplica a Android.)
 */
export function WalletProvider({ children }: { children: ReactNode }) {
  const endpoint = useMemo(() => getRpcUrl(), []);
  const wallets = useMemo((): Adapter[] => [new PhantomWalletAdapter()], []);

  const onError = useCallback((error: WalletError) => {
    if (error instanceof WalletNotReadyError) {
      console.warn(
        "[wallet] Phantom no listo. En Safari/móvil usá el Select Wallet morado; en PC, Chrome + extensión."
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
        localStorageKey="feriacheck-wallet"
        onError={onError}
      >
        <WalletModalProvider>{children}</WalletModalProvider>
      </SolanaWalletProvider>
    </ConnectionProvider>
  );
}

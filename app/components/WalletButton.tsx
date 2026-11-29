"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { useWallet } from "@solana/wallet-adapter-react";
import {
  connectViaPhantomFallback,
  needsPhantomDeepLink,
} from "@/lib/mobileWallet";

const WalletMultiButton = dynamic(
  async () =>
    (await import("@solana/wallet-adapter-react-ui")).WalletMultiButton,
  {
    ssr: false,
    loading: () => (
      <span
        className="fc-btn fc-btn--ghost"
        style={{ minWidth: "8.5rem", opacity: 0.5, pointerEvents: "none" }}
        aria-hidden
      >
        Wallet
      </span>
    ),
  }
);

/**
 * Safari / móvil sin extensión → Select Wallet morado.
 * Chrome + extensión → Select Wallet normal.
 * El primer render es siempre el mismo (SSR) para no romper hidratación.
 */
export function WalletButton() {
  const { connected } = useWallet();
  const [ready, setReady] = useState(false);
  const [useDeepLink, setUseDeepLink] = useState(false);

  useEffect(() => {
    const sync = () => {
      setUseDeepLink(needsPhantomDeepLink() && !connected);
      setReady(true);
    };
    sync();
    const t = window.setTimeout(sync, 500);
    return () => window.clearTimeout(t);
  }, [connected]);

  // Placeholder idéntico en server y primer paint del cliente
  if (!ready) {
    return (
      <div className="fc-wallet-controls">
        <span
          className="fc-btn fc-btn--ghost"
          style={{ minWidth: "8.5rem", opacity: 0.5, pointerEvents: "none" }}
          aria-hidden
        >
          Wallet
        </span>
      </div>
    );
  }

  return (
    <div className="fc-wallet-controls">
      {useDeepLink ? (
        <button
          type="button"
          className="wallet-adapter-button wallet-adapter-button-trigger fc-btn--wallet-phantom"
          onClick={() => connectViaPhantomFallback()}
        >
          Select Wallet
        </button>
      ) : (
        <WalletMultiButton />
      )}
    </div>
  );
}

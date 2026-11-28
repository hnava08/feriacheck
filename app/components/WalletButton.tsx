"use client";

import dynamic from "next/dynamic";

/** Botón de wallet solo en cliente — evita 6× WalletContext en static render. */
export const WalletButton = dynamic(
  async () => {
    const mod = await import("@solana/wallet-adapter-react-ui");
    return mod.WalletMultiButton;
  },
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

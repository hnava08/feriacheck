"use client";

import { isDemoMode } from "@/lib/client";

/** Aviso claro y discreto para jurados. */
export function DemoBanner() {
  if (!isDemoMode()) return null;
  return (
    <div className="fc-banner mb-8">
      <strong className="font-semibold text-[var(--ink)]">Modo demo.</strong>{" "}
      Podés recorrer crear → aceptar → completar en este navegador. Cuando Harold
      conecte Devnet, el mismo flujo usa la cadena real.
    </div>
  );
}

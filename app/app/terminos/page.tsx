import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Términos — FeriaCheck",
  description: "Términos de uso de FeriaCheck",
};

export default function TerminosPage() {
  return (
    <article className="fc-rise mx-auto max-w-2xl space-y-8">
      <header className="space-y-3">
        <p className="fc-kicker">Legal</p>
        <h1 className="fc-head">Términos de uso</h1>
        <p className="fc-muted text-sm">Última actualización: noviembre 2026</p>
      </header>

      <div className="fc-legal space-y-6">
        <section className="space-y-2">
          <h2>Aceptación</h2>
          <p>
            Al usar FeriaCheck aceptás estos términos. Si no estás de acuerdo,
            no uses la aplicación.
          </p>
        </section>

        <section className="space-y-2">
          <h2>Qué hace el servicio</h2>
          <p>
            FeriaCheck permite registrar en Solana Devnet un apartado / seña
            entre vendedor y comprador, y compartir un comprobante público del
            estado (pendiente, aceptado, completado o cancelado).
          </p>
          <p>
            <strong>No movemos plata.</strong> La seña es un registro de lo
            acordado entre las partes; no hay custodia, escrow ni liquidación
            automática de fondos a través de FeriaCheck.
          </p>
        </section>

        <section className="space-y-2">
          <h2>Tu responsabilidad</h2>
          <ul>
            <li>Sos responsable de tu wallet, frases semilla y transacciones.</li>
            <li>
              Verificá bien la wallet del comprador / vendedor antes de firmar.
            </li>
            <li>
              El acuerdo comercial (entrega, calidad del ítem, reembolso de
              seña en efectivo, etc.) es entre las personas; FeriaCheck solo
              registra el estado on-chain.
            </li>
            <li>
              Usá Devnet y fondos de prueba. No confíes en esta demo para
              operaciones con valor real.
            </li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2>Sin garantías</h2>
          <p>
            El servicio se ofrece “tal cual”, en contexto de hackathon / red de
            prueba. Puede haber errores, interrupciones o cambios. No
            garantizamos disponibilidad continua ni que el registro on-chain
            resuelva disputas legales o comerciales.
          </p>
        </section>

        <section className="space-y-2">
          <h2>Limitación</h2>
          <p>
            En la medida permitida por la ley, no somos responsables por pérdidas
            derivadas del uso de la app, malas firmas, phishing, errores de
            red, ni incumplimientos entre vendedor y comprador.
          </p>
        </section>

        <section className="space-y-2">
          <h2>Cambios</h2>
          <p>
            Podemos actualizar estos términos. La fecha de actualización figura
            arriba. El uso continuado implica aceptación de la versión vigente.
          </p>
        </section>
      </div>

      <p>
        <Link href="/privacidad" className="fc-nav-link">
          Ver política de privacidad
        </Link>
      </p>
    </article>
  );
}

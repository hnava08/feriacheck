import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacidad — FeriaCheck",
  description: "Política de privacidad de FeriaCheck",
};

export default function PrivacidadPage() {
  return (
    <article className="fc-rise mx-auto max-w-2xl space-y-8">
      <header className="space-y-3">
        <p className="fc-kicker">Legal</p>
        <h1 className="fc-head">Privacidad</h1>
        <p className="fc-muted text-sm">Última actualización: noviembre 2026</p>
      </header>

      <div className="fc-legal space-y-6">
        <section className="space-y-2">
          <h2>Qué es FeriaCheck</h2>
          <p>
            FeriaCheck es una aplicación web para registrar señas y apartados en
            Solana (Devnet). No pedimos cuenta con email ni contraseña: la
            identidad es tu wallet (por ejemplo Phantom).
          </p>
        </section>

        <section className="space-y-2">
          <h2>Qué datos se usan</h2>
          <ul>
            <li>
              <strong>Direcciones de wallet</strong> que vos conectás o
              ingresás al crear un apartado (vendedor / comprador).
            </li>
            <li>
              <strong>Datos del apartado</strong> que cargás (título,
              condiciones, monto de seña acordada) y que se escriben en la
              blockchain.
            </li>
            <li>
              Datos técnicos básicos del navegador necesarios para que la app
              funcione (como cualquier sitio web).
            </li>
          </ul>
          <p>
            No pedimos nombre real, teléfono, documento ni datos bancarios.
          </p>
        </section>

        <section className="space-y-2">
          <h2>Dónde viven los datos</h2>
          <p>
            Los apartados y comprobantes quedan en <strong>Solana Devnet</strong>
            : son información pública on-chain. Cualquiera con el link del
            comprobante o la dirección puede verlos en la app o en un explorer.
          </p>
          <p>
            La conexión de wallet ocurre en tu dispositivo / extensión o app
            Phantom. FeriaCheck no guarda tu seed phrase ni tus claves privadas.
          </p>
        </section>

        <section className="space-y-2">
          <h2>Para qué se usan</h2>
          <p>
            Solo para operar el producto: crear, aceptar, completar o cancelar
            apartados y mostrar comprobantes verificables. No vendemos datos
            personales.
          </p>
        </section>

        <section className="space-y-2">
          <h2>Cookies y terceros</h2>
          <p>
            Podemos usar almacenamiento local del navegador para preferencias de
            wallet. El hosting (por ejemplo Vercel) y la red Solana / RPC pueden
            registrar tráfico técnico habitual de internet.
          </p>
        </section>

        <section className="space-y-2">
          <h2>Demo y red de prueba</h2>
          <p>
            Esta versión corre sobre <strong>Devnet</strong> (red de prueba). No
            uses fondos reales ni información sensible que no quieras pública.
          </p>
        </section>

        <section className="space-y-2">
          <h2>Contacto</h2>
          <p>
            Proyecto en el marco del hackathon Dev3pack × Solana (track Bolivia).
            Para dudas sobre esta política, usá los canales del equipo del
            proyecto.
          </p>
        </section>
      </div>

      <p>
        <Link href="/terminos" className="fc-nav-link">
          Ver términos de uso
        </Link>
      </p>
    </article>
  );
}

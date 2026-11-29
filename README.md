# FeriaCheck

<p align="center">
  <strong>Tu seña de feria, con comprobante.</strong>
  <br />
  Una herramienta para registrar y consultar apartados de forma transparente en las ferias de Santa Cruz de la Sierra.
  <br /><br />
  <a href="https://feriacheck.vercel.app/">Ver aplicación</a> ·
  <a href="https://github.com/hnava08/feriacheck">Repositorio</a>
</p>

---

## Sobre el proyecto

**FeriaCheck** es una aplicación web desarrollada para facilitar el registro y seguimiento de señas y apartados en ferias y ventas informales de Santa Cruz de la Sierra, Bolivia.

En este tipo de comercio, muchos acuerdos entre compradores y vendedores quedan registrados únicamente mediante conversaciones, mensajes de WhatsApp o acuerdos verbales. Esto puede generar confusiones sobre el producto reservado, el monto de la seña o el cumplimiento del acuerdo.

FeriaCheck propone una alternativa mediante tecnología blockchain: registrar las condiciones del apartado y generar un comprobante digital que permita consultar su información y estado.

**La seña no representa una transferencia de dinero.** FeriaCheck registra el monto acordado entre las partes, pero no realiza pagos, transferencias de SOL ni operaciones de escrow.

## ¿Cómo funciona?

El flujo principal de FeriaCheck contempla tres etapas:

### 1. Crear un apartado

El vendedor conecta su wallet y registra:

- Nombre del producto.
- Condiciones del apartado.
- Dirección pública de la wallet del comprador.
- Monto de la seña en bolivianos (Bs).

El registro queda asociado a las wallets de ambas partes.

### 2. Aceptar la seña

El comprador puede consultar el apartado y confirmar su aceptación mediante su wallet.

La aceptación modifica el estado del registro y deja constancia de la confirmación del comprador.

### 3. Compartir el comprobante

El apartado cuenta con una página de comprobante público que permite consultar sus datos y estado mediante un enlace compartible.

Los estados contemplados son:

| Estado | Descripción |
|---|---|
| **Pendiente** | El vendedor creó el apartado y espera la aceptación del comprador. |
| **Aceptado** | El comprador confirmó el acuerdo. |
| **Completado** | El vendedor confirmó la entrega del producto. |
| **Cancelado** | El vendedor canceló el apartado mientras seguía pendiente. |

## Características

- **Crear apartados:** registro de productos, condiciones, wallets y señas acordadas.
- **Aceptar acuerdos:** confirmación del comprador mediante su wallet.
- **Gestionar apartados:** consultar, completar o cancelar acuerdos según su estado y el rol de la wallet.
- **Mis apartados:** listado de registros asociados a una wallet, como vendedor o comprador.
- **Comprobantes digitales:** recibos con información del producto, monto, participantes y estado.
- **Enlaces compartibles:** consulta pública de los comprobantes.
- **Código QR:** acceso al enlace del comprobante.
- **Verificación en Solana Explorer:** consulta de la cuenta del apartado en la red Devnet.

## Tecnologías utilizadas

| Tecnología | Función |
|---|---|
| Next.js 15 | Framework para el desarrollo web. |
| React 19 | Construcción de interfaces. |
| TypeScript | Tipado y organización del código. |
| Tailwind CSS | Estilos y diseño de la interfaz. |
| Framer Motion | Animaciones y transiciones. |
| Rust | Lenguaje del programa on-chain. |
| Anchor 0.31 | Framework para desarrollar programas en Solana. |
| Solana Web3.js | Interacción con la red Solana. |
| Phantom Wallet Adapter | Conexión e interacción con wallets. |
| qrcode.react | Generación de códigos QR para comprobantes. |
| Vercel | Despliegue de la aplicación web. |

## Arquitectura del proyecto

El repositorio está organizado en un frontend web y un programa blockchain.

```text
feriacheck/
│
├── app/
│   ├── app/
│   │   ├── page.tsx
│   │   ├── create/
│   │   ├── holds/
│   │   ├── proof/
│   │   ├── privacidad/
│   │   └── terminos/
│   │
│   ├── components/
│   ├── lib/
│   │   ├── clients/
│   │   ├── client.ts
│   │   ├── anchorClient.ts
│   │   ├── demoStore.ts
│   │   └── feriacheck.ts
│   │
│   └── package.json
│
├── programs/
│   └── feriacheck/
│       ├── src/
│       │   └── lib.rs
│       └── Cargo.toml
│
├── tests/
│   └── feriacheck.ts
│
├── Anchor.toml
├── Cargo.toml
├── package.json
├── .env.example
└── README.md
```

### Frontend

La carpeta `app/` contiene la aplicación desarrollada con Next.js.

Sus principales secciones son:

- `/`: página principal y presentación del proyecto.
- `/create`: formulario para crear apartados.
- `/holds`: consulta y gestión de apartados.
- `/proof/[id]`: comprobante individual de un apartado.
- `/privacidad`: política de privacidad.
- `/terminos`: términos de uso.

La lógica de interacción con los registros se encuentra en `app/lib/`, donde se implementan los clientes de demostración y de conexión con Solana.

### Programa on-chain

El programa se encuentra en `programs/feriacheck/src/lib.rs` y está desarrollado con Rust y Anchor.

Implementa cuatro instrucciones:

| Instrucción | Responsable | Función |
|---|---|---|
| `create_hold` | Vendedor | Crear un apartado. |
| `accept_hold` | Comprador | Aceptar el apartado. |
| `complete_hold` | Vendedor | Marcar el apartado como entregado. |
| `cancel_hold` | Vendedor | Cancelar un apartado pendiente. |

Los registros utilizan una **PDA (Program Derived Address)** con las siguientes seeds:

```text
["hold", seller, hold_id]
```

El programa almacena:

- Wallet del vendedor.
- Wallet del comprador.
- Nombre y descripción del producto.
- Monto de la seña acordada.
- Estado del apartado.
- Fecha de creación.
- Identificador del apartado.

El programa valida los permisos de las wallets y las transiciones de estado. Por ejemplo, únicamente el comprador registrado puede aceptar un apartado y únicamente el vendedor puede completarlo o cancelarlo.

## Modos de funcionamiento

FeriaCheck contempla dos modos de funcionamiento:

### Solana Devnet

Utiliza el programa Anchor y la red de pruebas de Solana para registrar los apartados mediante transacciones firmadas con una wallet compatible.

Las operaciones se realizan mediante el cliente `anchorClient.ts`.

**Program ID configurado:**

```text
DZ4KvFVXq8eikPmHg2vhNYAUecWGck7vCKhipKcBTwX2
```

### Modo demostración

El proyecto también incluye un cliente de demostración que utiliza `localStorage` del navegador para guardar y gestionar apartados localmente.

Este modo permite recorrer el flujo de la aplicación sin ejecutar transacciones blockchain.

Los datos de demostración no se registran en Solana, no generan transacciones reales y no son compartidos entre navegadores o dispositivos.

La vista previa del comprobante en la página principal también utiliza información de ejemplo.

## Instalación y ejecución local

### Requisitos

- Node.js y npm.
- Git.
- Phantom Wallet para las operaciones que requieren firma.
- Solana CLI y Anchor CLI para trabajar con el programa on-chain.

### 1. Clonar el repositorio

```bash
git clone https://github.com/hnava08/feriacheck.git
cd feriacheck
```

### 2. Configurar las variables de entorno

Crear el archivo de configuración del frontend:

```bash
cp .env.example app/.env.local
```

Las variables utilizadas son:

```env
NEXT_PUBLIC_PROGRAM_ID=DZ4KvFVXq8eikPmHg2vhNYAUecWGck7vCKhipKcBTwX2

NEXT_PUBLIC_RPC_URL=https://api.devnet.solana.com

NEXT_PUBLIC_DEMO_MODE=false
```

Descripción:

| Variable | Función |
|---|---|
| `NEXT_PUBLIC_PROGRAM_ID` | Dirección del programa FeriaCheck. |
| `NEXT_PUBLIC_RPC_URL` | Endpoint RPC de Solana. |
| `NEXT_PUBLIC_DEMO_MODE` | Selecciona el cliente de demostración o el cliente on-chain. |

**Importante:** `NEXT_PUBLIC_DEMO_MODE=false` activa el cliente conectado a Solana. Si se establece en `true`, o no se define, se utiliza el modo de demostración.

### 3. Instalar dependencias del frontend

```bash
cd app
npm install
```

### 4. Ejecutar la aplicación

```bash
npm run dev
```

Abrir:

```text
http://localhost:3000
```

### 5. Generar una versión de producción

```bash
npm run build
npm run start
```

## Pruebas del programa

El repositorio incluye pruebas automatizadas para el programa Anchor en:

```text
tests/feriacheck.ts
```

Las pruebas contemplan:

- Crear, aceptar y completar un apartado.
- Crear y cancelar un apartado pendiente.
- Rechazar la aceptación por una wallet no autorizada.

Para ejecutar las pruebas desde la raíz del proyecto:

```bash
npm install
npm test
```

Se requiere tener configurado el entorno de Solana y Anchor para ejecutar las pruebas on-chain.

## Red blockchain

FeriaCheck está diseñado para utilizar **Solana Devnet**, una red de pruebas para desarrollar y validar aplicaciones blockchain.

La aplicación utiliza Phantom como wallet para firmar las operaciones que requieren autorización.

No se utiliza Mainnet ni se realizan transferencias reales de fondos.

## Privacidad y seguridad

FeriaCheck no requiere cuentas con correo electrónico ni contraseñas.

La identificación de los participantes se realiza mediante direcciones públicas de wallet.

Los datos registrados on-chain son públicos y no pueden tratarse como información privada. La aplicación no solicita ni almacena frases semilla o claves privadas de las wallets.

Para más información:

- [Política de privacidad](https://feriacheck.vercel.app/privacidad)
- [Términos y condiciones](https://feriacheck.vercel.app/terminos)

## Equipo

Proyecto desarrollado para el **Dev3pack Global Hackathon × Solana**.

| Integrante | Responsabilidad |
|---|---|
| **Steven** | Desarrollo del programa on-chain con Rust y Anchor. |
| **David** | Desarrollo del frontend con Next.js. |
| **Harold** | Integración del proyecto y conexión entre frontend y blockchain. |
| **Linda** | Documentación, demostración y entrega. |

## Hackathon

**Dev3pack Global Hackathon × Solana**

- Track: Bolivia.
- Hub: Santa Cruz de la Sierra.
- Código del hub: `BOLIVIA`.

## Enlaces

| Recurso | Enlace |
|---|---|
| Aplicación web | https://feriacheck.vercel.app/ |
| Repositorio GitHub | https://github.com/hnava08/feriacheck |
| Hackathon | https://hack.dev3pack.xyz/ |
| Plataforma de entrega | https://app.dev3pack.xyz/ |
| Solana Explorer (Devnet) | https://explorer.solana.com/?cluster=devnet |
| Solana Faucet | https://faucet.solana.com/ |

---

<p align="center">
  <strong>FeriaCheck</strong>
  <br />
  Hecho en Santa Cruz. Listo para la feria.
  <br /><br />
  Dev3pack Global Hackathon × Solana · 2026
</p>

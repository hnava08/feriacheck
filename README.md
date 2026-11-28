# FeriaCheck

Señas y apartados verificables on-chain para ferias de **Santa Cruz de la Sierra** (Solana Devnet).

> Hackathon: Dev3pack × Solana · Track Bolivia (`BOLIVIA`)

## Stack

| Carpeta | Qué | Quién |
|---------|-----|--------|
| `programs/feriacheck/` | Programa Rust / Anchor | Steven |
| `app/` | Frontend Next.js | David (+ Harold integra) |

## Setup rápido

```bash
# Frontend
cd app
cp ../.env.example .env.local
npm install
npm run dev
```

Abrir [http://localhost:3000](http://localhost:3000).

Phantom: Settings → Developer Settings → Testnet Mode → **Solana Devnet**.

## Variables de entorno

Ver `.env.example`:

- `NEXT_PUBLIC_PROGRAM_ID` — lo entrega Steven tras el deploy
- `NEXT_PUBLIC_RPC_URL` — Devnet RPC
- `NEXT_PUBLIC_DEMO_MODE` — `true` para demo local; `false` para chain

## Flujo MVP

1. Vendedor crea apartado (ítem + seña + wallet comprador)
2. Comprador acepta
3. Se completa (entregado)
4. Comprobante público en `/proof/[id]`

## Estado del repo

Base iniciada por **Harold** (integración).  
On-chain: **Steven** (`programs/feriacheck/`, `ONCHAIN_FOR_DAVID.md`, IDL).  
Frontend: **David** (UI + modo demo); ver `FRONTEND_FOR_LINDA.md`.  
README final / video / submit: **Linda**.

Helper PDA: `getHoldPda()` en `app/lib/feriacheck.ts`  
IDL: `app/lib/idl/feriacheck.json`

## Links

- Hackathon: https://hack.dev3pack.xyz/
- Submit: https://app.dev3pack.xyz/
- Explorer Devnet: https://explorer.solana.com/?cluster=devnet
- Faucet: https://faucet.solana.com/

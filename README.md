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

## Flujo MVP

1. Vendedor crea apartado (ítem + seña + wallet comprador)
2. Comprador acepta
3. Se completa (entregado)
4. Comprobante público en `/proof/[id]`

## Estado del repo

Base iniciada por **Harold** (integración).  
On-chain MVP en branch `onchain` (**Steven**): instrucciones + PDA + IDL de referencia.  
UI en paralelo (**David**). README final / video: **Linda**.

Ver contrato on-chain: `programs/feriacheck/README.md`  
IDL para el front: `app/lib/idl/feriacheck.json`  
Helper PDA: `getHoldPda()` en `app/lib/feriacheck.ts`

## Links

- Hackathon: https://hack.dev3pack.xyz/
- Submit: https://app.dev3pack.xyz/
- Explorer Devnet: https://explorer.solana.com/?cluster=devnet
- Faucet: https://faucet.solana.com/

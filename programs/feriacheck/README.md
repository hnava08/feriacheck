# FeriaCheck — programa on-chain (Steven)

Señas / apartados verificables en Solana **Devnet**.  
`deposit_amount` es **solo registro numérico** (ej. Bs × 100). **No hay escrow ni transfer de tokens.**

## Estado para Harold / David

```text
PROGRAM_ID=Fg6PaFpoGXkYsidMpWTK6W2BeZ7FEfcYkg476zPFsLnS
CLUSTER=devnet
```

> `PROGRAM_ID` es el placeholder de Anchor hasta el `anchor deploy`.  
> Tras deploy: actualizar `declare_id!`, `Anchor.toml`, `.env.example` y este bloque.

IDL de referencia (alineado al programa):  
`programs/feriacheck/idl/feriacheck.json` → copiado también en `app/lib/idl/feriacheck.json`.

## Instrucciones

| Ix | Firmante | Precondición | Resultado |
|----|----------|--------------|-----------|
| `create_hold` | seller | — | Hold en `Pending` |
| `accept_hold` | buyer | `Pending` | → `Accepted` |
| `complete_hold` | seller | `Accepted` | → `Completed` |
| `cancel_hold` | seller | `Pending` | → `Cancelled` |

```
Pending → Accepted → Completed
    ↘ Cancelled
```

## PDA

```text
seeds = ["hold", seller_pubkey, hold_id.to_le_bytes()]
```

En el front ya está `getHoldPda()` en `app/lib/feriacheck.ts`.

```ts
import { getHoldPda } from "@/lib/feriacheck";
const [pda, bump] = getHoldPda(programId, sellerPubkey, holdId);
```

## Cuenta `Hold`

| Campo | Tipo | Notas |
|-------|------|--------|
| `seller` | `Pubkey` | Creador |
| `buyer` | `Pubkey` | Debe aceptar |
| `item_title` | `String` max 64 | |
| `item_description` | `String` max 256 | |
| `deposit_amount` | `u64` | Unidades enteras; sin mover SOL |
| `status` | enum u8 | 0 Pending, 1 Accepted, 2 Completed, 3 Cancelled |
| `created_at` | `i64` | unix ts |
| `hold_id` | `u64` | parte de la PDA |
| `bump` | `u8` | |

## Args `create_hold`

```
hold_id: u64
item_title: String
item_description: String
deposit_amount: u64
```

Cuentas: `seller` (signer+payer), `buyer` (unchecked), `hold` (PDA init), `system_program`.

## Deploy Devnet

```bash
solana config set --url devnet
solana airdrop 2
anchor build
anchor keys list
# pegar Program ID en declare_id! + Anchor.toml [programs.devnet]
anchor build
anchor deploy --provider.cluster devnet
```

Entregar a Harold:

1. Program ID real  
2. IDL generado (`target/idl/feriacheck.json`)  
3. Seeds (arriba)  
4. `anchor test` OK  

## Tests

```bash
anchor test
```

Cubre create→accept→complete, create→cancel, y reject de impostor.

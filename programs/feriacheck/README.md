# FeriaCheck — programa on-chain (Steven)

Programa Solana (Anchor preferido) para señas / apartados de feria.

## Instrucciones

| Instrucción | Quién | Qué |
|-------------|-------|-----|
| `create_hold` | Vendedor | Crea apartado |
| `accept_hold` | Comprador | Acepta seña/apartado |
| `complete_hold` | Vendedor (documentar si ambos) | Cierra como entregado |
| `cancel_hold` | Vendedor si `Pending` | Cancela |

## Cuenta (mínimo)

- `seller`, `buyer` (pubkeys)
- `item_title` (max ~64)
- `item_description` (max ~256)
- `deposit_amount` (u64, registro numérico — **no** transferir tokens en MVP)
- `status`: Pending → Accepted → Completed | Cancelled
- `created_at` (i64)
- `bump` (u8)

## PDA sugerida

```text
seeds = ["hold", seller, hold_id]
```

## Entregar a Harold

1. Program ID (Devnet)
2. IDL (si Anchor)
3. Seeds / cómo derivar la PDA
4. Ejemplo de test (CLI o script)

Cuando esté desplegado, pegar aquí:

```text
PROGRAM_ID=
CLUSTER=devnet
```

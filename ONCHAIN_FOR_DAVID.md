# Para David (y Harold) — contrato on-chain listo

Steven dejó el programa Anchor en `programs/feriacheck/`.

## Qué puedes usar ya (sin esperar deploy)

1. **Tipos / estados / límites** — `app/lib/feriacheck.ts`  
2. **PDA** — `getHoldPda(programId, seller, holdId)`  
3. **IDL de referencia** — `app/lib/idl/feriacheck.json`  
4. **Mocks** — `MOCK_HOLD` en `app/lib/client.ts` para maquetar

## Firmas de instrucciones

| Método | Quién firma | Args |
|--------|-------------|------|
| `createHold` | vendedor | `holdId`, `itemTitle`, `itemDescription`, `depositAmount` + cuenta `buyer` |
| `acceptHold` | comprador | solo cuenta `hold` |
| `completeHold` | vendedor | solo cuenta `hold` (debe estar Accepted) |
| `cancelHold` | vendedor | solo cuenta `hold` (solo Pending) |

`depositAmount`: enteros (ej. Bs × 100). **No mueve SOL.**

## Proof page

El `id` de `/proof/[id]` puede ser la **pubkey de la PDA** del hold (recomendado para share link), o `seller + holdId` y derivar con `getHoldPda`.

## Estado integración (Harold)

- [x] Program ID Devnet: `DZ4KvFVXq8eikPmHg2vhNYAUecWGck7vCKhipKcBTwX2`
- [x] IDL en `app/lib/idl/feriacheck.json`
- [x] Cliente Anchor: `app/lib/anchorClient.ts` (`NEXT_PUBLIC_DEMO_MODE=false`)

Demo local: `NEXT_PUBLIC_DEMO_MODE=true` en `app/.env.local`.

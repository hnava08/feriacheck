# FeriaCheck

Señas y apartados **verificables on-chain** para ferias de **Santa Cruz de la Sierra**.

> Dev3pack Global Hackathon × Solana · Track Bolivia (`BOLIVIA`)

**Demo:** [https://feriacheck.vercel.app](https://feriacheck.vercel.app)

---

## El problema

En la feria, el apartado se cierra con un mensaje de WhatsApp o un apretón de manos. Si el comprador no vuelve, o el vendedor vende a otro, no hay prueba clara de lo acordado: precio de seña, ítem, ni quién aceptó.

FeriaCheck deja esa seña registrada en **Solana (Devnet)** como un comprobante público que cualquiera puede abrir y verificar.

## Qué es

Una app web donde:

1. El **vendedor** registra el apartado (qué se aparta, condiciones, wallet del comprador y monto de la seña acordada).
2. El **comprador** acepta con su wallet.
3. Al entregar, el vendedor marca el apartado como **completado**.
4. El link del **comprobante** sirve para mostrar el estado en la feria (pendiente → aceptado → completado).

La seña es un **registro de lo acordado**: no se mueve plata on-chain ni hay escrow. La identidad es la **wallet** (Phantom); no hay login con email.

## Cómo funciona

| Paso | Quién | Qué pasa |
|------|--------|----------|
| Crear apartado | Vendedor | Firma la creación del hold on-chain |
| Aceptar | Comprador | Confirma la seña con su wallet |
| Completar / cancelar | Vendedor | Cierra como entregado, o cancela si sigue pendiente |
| Verificar | Cualquiera | Abre `/proof/[id]` y ve el estado + Explorer |

Mis apartados lista lo de tu wallet: como vendedor o como comprador, según el rol en cada seña.

En iPhone / Safari el camino es abrir la web **dentro de Phantom**. En Chrome de escritorio, la extensión.

## Stack

- **On-chain:** Rust / Anchor · Solana Devnet  
- **Frontend:** Next.js · wallet adapter (Phantom)  
- **Comprobante:** recibo + QR con link público  

## Competencia

Hackathon [Dev3pack × Solana](https://hack.dev3pack.xyz/), hub **Bolivia / Santa Cruz**.

Entrega esperada del track: producto usable, demo en vivo, video corto y submit en [app.dev3pack.xyz](https://app.dev3pack.xyz/) con hub `BOLIVIA`.

## Links

- App: https://feriacheck.vercel.app  
- Privacidad: https://feriacheck.vercel.app/privacidad  
- Términos: https://feriacheck.vercel.app/terminos  
- Hackathon: https://hack.dev3pack.xyz/  
- Submit: https://app.dev3pack.xyz/  
- Explorer (Devnet): https://explorer.solana.com/?cluster=devnet  
- Faucet: https://faucet.solana.com/  

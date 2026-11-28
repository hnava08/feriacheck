# Para Linda (demo / entrega) — frontend listo

David dejó la UI en la rama **`frontend`** (carpeta `app/`).

## Qué mostrar en el video (&lt; 3 min)

1. Home — problema “te lo aparto” → comprobante verificable  
2. Conectar Phantom (Devnet)  
3. **Crear apartado** (ítem + seña Bs + wallet comprador)  
4. **Mis apartados** → aceptar / completar  
5. **`/proof/[id]`** — copiar link + Explorer  

Guion sugerido: feria Santa Cruz → seña sin prueba → FeriaCheck → link público.

## Cómo correr la demo

```bash
cd app
cp ../.env.example .env.local
npm install
npm run dev
```

Abrir http://localhost:3000  

Por defecto `NEXT_PUBLIC_DEMO_MODE=true`: el flujo completo funciona en el navegador (localStorage) aunque el Program ID aún sea placeholder. Ideal para grabar mientras Harold termina Devnet.

## Rutas

| Ruta | Uso |
|------|-----|
| `/` | Pitch + flujo en 3 pasos |
| `/create` | Vendedor crea seña |
| `/holds` | Lista + acciones (aceptar / completar / cancelar) |
| `/proof/demo` | Comprobante de ejemplo |
| `/proof/[pda]` | Comprobante compartible |

## Para el README final

- Problema: señas de feria sin prueba (Santa Cruz)  
- Solución: create → accept → complete, estado on-chain  
- Stack: Next.js + Phantom + programa Anchor (`programs/feriacheck/`)  
- Env: ver `.env.example`  
- Créditos foto: footer de la app + `app/public/brand/credits.json`  

## Pendiente de otros

- **Steven / Harold:** deploy Devnet + Program ID real  
- **Harold:** `NEXT_PUBLIC_DEMO_MODE=false` y cablear `app/lib/client.ts` al IDL  
- **Linda:** video, README completo, submit hub **BOLIVIA**, Vercel  

## Deploy Vercel

Root del front: carpeta **`app/`**.  
Env vars: las de `.env.example`.

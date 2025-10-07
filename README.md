# Puntored – Recargas (React + TypeScript + Vite)

Frontend que implementa el **módulo de recargas móviles** para el caso Puntored. Incluye autenticación con token *Bearer*, consulta de proveedores, compra de recargas, ticket/resumen y un histórico persistido en `localStorage`. La UI usa **BEM**, tipografía **Exo**, y colores de marca **rosa `#f10a80`** y **negro `#373737`**. Diseño **responsive** con **menú hamburguesa** en móviles.

---

## Características
- **Auth** (`POST /auth`): login y almacenamiento de token + expiración.
- **Proveedores** (`POST /recharge/find-suppliers`): lista de operadores (filtrables a móviles).
- **Compra** (`POST /recharge/buy`): recarga con validaciones y **ticket**.
- **Histórico**: persistencia simple en `localStorage` (hasta 200).
- **Validaciones de negocio** con **Zod**:
  - Teléfono: 10 dígitos, sólo números, **empieza en “3”**.
  - Monto: entero entre **1,000** y **100,000** COP.
- **UI/UX**:
  - **BEM**: bloques `.c-*` (`.c-card`, `.c-btn--primary`, etc.).
  - **Tipografía**: Exo (Google Fonts).
  - **Colores**: `--color-primary:#f10a80`, `--color-text:#373737`.
  - **Hamburguesa móvil**: mismo contenido que la barra superior.
  - **Proveedor seleccionado**: botón activo con **fondo rosa** y **texto blanco**.
- **Router**: `react-router-dom` (Login, Recargas, Histórico).
- **Toasts**: feedback con `sonner`.
- **Micro‑frontend (opcional)**: Module Federation expone `./RechargeApp`.

---

## Estructura
```
puntored-recargas/
├─ .env               # credenciales de ejemplo (ver variables)
├─ .env.example
├─ index.html
├─ package.json
├─ tsconfig.json
├─ vite.config.ts
├─ tailwind.config.js
├─ postcss.config.js
└─ src/
   ├─ App.tsx
   ├─ main.tsx
   ├─ routes.tsx
   ├─ styles/index.css           # BEM + tokens de color/tipografía
   ├─ types.ts
   ├─ utils/validation.ts        # Reglas Zod
   ├─ lib/
   │  ├─ api.ts                  # axios + interceptor Bearer
   │  ├─ auth.ts                 # login (/auth)
   │  └─ storage.ts              # token + histórico
   ├─ hooks/
   │  ├─ useAuth.ts
   │  ├─ useSuppliers.ts
   │  └─ useRecharge.ts
   ├─ components/
   │  ├─ Navbar.tsx              # incluye hamburguesa responsive
   │  ├─ SupplierSelect.tsx      # botones con estado seleccionado
   │  ├─ TicketModal.tsx
   │  └─ LoadingSkeleton.tsx
   └─ pages/
      ├─ Login.tsx
      ├─ Recharge.tsx
      └─ History.tsx
```

---

## Requisitos & Stack
- Node 18+ (recomendado), pnpm / npm / yarn
- React 18, TypeScript 5, Vite 5
- TailwindCSS 3, Axios 1, Zod 3, React Router 6, Sonner

---

## Uso rápido
```bash
pnpm i                   # o npm i / yarn
cp .env.example .env     # ya viene un .env de ejemplo
pnpm dev
```
App en: http://localhost:5173

---

## Autenticación
- **Login**: `POST /auth` con `{ username, password, commerce }`.
- Guarda `token` (Bearer) y `expiration` en `localStorage`.
- Interceptor Axios añade `Authorization: Bearer <token>`.

### Bypass temporal del login (para revisar pantallas)
Opción por entorno (limpia y reversible):
```
VITE_BYPASS_AUTH=true
```
En `src/routes.tsx` se respeta esta bandera para permitir navegación sin token.

> Alternativa rápida: en DevTools -> Console
> ```js
> localStorage.setItem('pr_token','dev-token');
> localStorage.setItem('pr_token_exp','2099-01-01T00:00:00.000Z');
> location.reload();
> ```

---

## UI y Estilos
- **Sin modo oscuro**. Paleta clara con `--color-primary:#f10a80` y `--color-text:#373737`.
- **Fuente**: Exo (cargada en `index.html`).
- **BEM** en `src/styles/index.css`:
  - `.c-card`, `.c-btn`, `.c-btn--primary`, `.c-btn--ghost`, `.c-input`, `.c-label`, `.c-navbar`, `.c-hamburger`, `.c-mobile-menu`, etc.
- **Menú hamburguesa**:
  - En móviles se muestra la hamburguesa a la **izquierda** y luego el **logo**.
  - En desktop aparecen los botones “Recargas”, “Histórico”, “Login/Salir” y la hamburguesa se oculta.
- **Login sin botones de navegación**: la navbar **oculta** “Recargas/Histórico” en `/login`.

---

## Rutas
- `/login` – formulario de autenticación. La navbar **oculta** Recargas/Histórico aquí.
- `/recharge` – formulario de recarga, validaciones y ticket.
- `/history` – tabla con fecha, teléfono, proveedor (código) y valor.

Protección por token (o `VITE_BYPASS_AUTH=true`).

---

## Build & Deploy
```bash
pnpm build
pnpm preview
```
- **Vercel/Netlify**: *build* con `vite build` y servir `dist/`.
- Como **micro‑frontend**, se expone `./RechargeApp` (ver `vite.config.ts`, @originjs/vite-plugin-federation).

---

## Roadmap (ideas)
- Persistir ticket completo en histórico (PDF/imagen opcional).
- Paginación/scroll virtual del histórico.
- Tests de integración.

---

## Autor & Licencia
Hecho para la **prueba técnica Puntored**. Uso educativo/demostrativo.
© 2025.

# IOFinance React App

A React implementation of banking and fintech screens inspired by the [IOFinance UI Kit](https://www.whiteui.store/product/iofinance) from WhiteUI.Store.

> **Note:** The original IOFinance product is a Figma/Sketch/Framer design kit. This project recreates the screen types and layout patterns in code—it does not include proprietary design assets from the kit. If you own the kit, you can use its tokens and exports to refine colors and spacing.

## Screens

| Route | Screen |
|-------|--------|
| `/login` | Sign in |
| `/dashboard` | Admin dashboard with metrics & charts |
| `/accounts` | Balances & accounts |
| `/wallet` | Wallet details |
| `/transactions` | Transaction list |
| `/transactions/:id` | Payment details |
| `/invoices` | Invoice list |
| `/invoices/:id` | Invoice detail |
| `/cards` | Card management |
| `/reports` | Reports & metrics |
| `/settings` | Profile settings (light/dark theme) |

## Stack

- React 19 + TypeScript
- Vite
- React Router
- **Redux Toolkit + React Redux** (global state)
- Recharts
- Inter + Material Symbols (Google Fonts)

## Redux state

| Slice | Purpose |
|-------|---------|
| `auth` | Login/logout, current user |
| `theme` | Light/dark mode (persisted to `localStorage`) |
| `finance` | Transactions, invoices, accounts, cards, chart data |
| `ui` | Search query, settings tab |

Typed hooks: `useAppDispatch`, `useAppSelector` from `src/store/hooks.ts`.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173), sign in from the login page (any credentials), then explore the app.

```bash
npm run build   # production build
npm run preview # preview production build
```

## License

UI patterns are inspired by IOFinance (WhiteUI.Store). This codebase is for your project use; respect the [IOFinance license](https://www.whiteui.store/product/iofinance) if you purchased the design kit.

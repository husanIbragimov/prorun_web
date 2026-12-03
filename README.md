# ProRun Web

[prorun.uz](https://prorun.uz) frontend — yugurish musobaqalariga ro'yxatdan o'tish, natijalar va profil.

**Stack:** React 19 · TypeScript · Vite · Tailwind CSS v4 · shadcn/ui · TanStack Query · React Router

## Ishga tushirish

```bash
cp .env.example .env   # VITE_API_URL ni sozlang
npm install
npm run dev            # http://localhost:5173
```

| Buyruq | Vazifasi |
|---|---|
| `npm run dev` | Dev server |
| `npm run build` | Type-check + production build (`dist/`) |
| `npm run preview` | Build'ni lokal ko'rish |
| `npm run lint` | oxlint |

## Sahifalar

| Yo'l | Sahifa | Kirish |
|---|---|---|
| `/` | Bosh sahifa: hero, joriy musobaqalar, natijalar, yangiliklar | — |
| `/competitions/:id` | Musobaqa + ro'yxatdan o'tish | — |
| `/results/:id` | To'liq protokol | — |
| `/clubs`, `/news`, `/news/:id`, `/about` | | — |
| `/login`, `/register`, `/verify`, `/forgot-password` | Auth | mehmon |
| `/my-competitions` | Faol / kelgusi / o'tgan, QR-chipta | ✓ |
| `/profile`, `/profile/medals`, `/profile/settings` | Profil | ✓ |
| `/admin` | Admin panel (skelet) | admin |

Arxitektura va qoidalar: [`CLAUDE.md`](./CLAUDE.md), [`.claude/docs/`](./.claude/docs).

Production'da SPA sifatida joylashtiring: barcha noma'lum yo'llar `index.html` ga qaytishi kerak.

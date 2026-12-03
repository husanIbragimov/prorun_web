---
description: Yangi sahifa qo'shish (user yoki admin) — loyiha qoidalari bo'yicha
argument-hint: <user|admin> <sahifa nomi va vazifasi>
---

Yangi sahifa qo'sh: $ARGUMENTS

Qadamlar (`.claude/docs/architecture.md` → "Yangi user sahifasi qo'shish" / "Admin panel"):

1. Dizayn tizimini (`.claude/docs/design-system.md`) va unga eng o'xshash mavjud sahifani o'qi.
2. Kerakli backend endpointlarini `.claude/docs/api.md` va backend serializer'laridan aniqla.
   Yo'q bo'lsa — to'xtab, nima yetishmasligini ayt.
3. Domen qatlami: `modules/<domain>/types.ts` → `api.ts` → `queries.ts`.
4. Sahifa: `pages/<user|admin>/<nom>/<Nom>Page.tsx` (default export), `useDocumentTitle`, `PageHeader`.
5. `app/pages.ts` (lazy), `app/router.tsx`, `shared/config/routes.ts`, kerak bo'lsa `navigation.ts`.
6. Yuklanish / xato / bo'sh holatlar; mobil (390px) ko'rinish.
7. `npm run build && npm run lint`.

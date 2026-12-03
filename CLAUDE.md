# ProRun Web — frontend

prorun.uz — O'zbekistondagi yugurish musobaqalariga ro'yxatdan o'tish sayti. Bu repo faqat **frontend**;
backend alohida repo: `../api.prorun.uz` (Django REST, JWT).

Sayt ikki qismdan iborat:
- **User sayti** (`/`) — hozir faol ishlanmoqda.
- **Admin panel** (`/admin`) — skelet tayyor (layout, guard, dashboard). Bo'limlar keyin qo'shiladi.

## Stack

React 19 · TypeScript (strict) · Vite · Tailwind CSS v4 · shadcn/ui (Radix) · TanStack Query · React Router · lucide-react · sonner

## Buyruqlar

```bash
npm run dev      # http://localhost:5173
npm run build    # tsc -b + vite build — har bir o'zgarishdan keyin o'tishi shart
npm run lint     # oxlint — ogohlantirishsiz bo'lishi kerak
npx shadcn@latest add <component>   # yangi shadcn komponent → src/shared/ui/
```

`.env` → `VITE_API_URL` (namuna: `.env.example`).

## Batafsil qoidalar (ishni boshlashdan oldin o'qing)

- @.claude/docs/architecture.md — papkalar tuzilishi, qatlamlar, import qoidalari, yangi sahifa qo'shish
- @.claude/docs/design-system.md — ranglar, shrift, radius, tipografiya, komponentlar
- @.claude/docs/code-style.md — TypeScript/React kod uslubi, nomlash, matnlar
- @.claude/docs/api.md — backend endpointlari, auth oqimi, ma'lum kamchiliklar

## Oltin qoidalar

1. **Faqat Tailwind + shadcn/ui.** `.css`/`.module.css` fayl, `style={{}}` (dinamik qiymatdan tashqari) va boshqa CSS kutubxonalari yo'q. Yagona CSS fayl — `src/app/styles/index.css` (faqat tema tokenlari).
2. **Rang/shriftni qo'lda yozmang.** `bg-primary`, `text-muted-foreground`, `rounded-card` kabi token klasslarini ishlating. Hex rang yozish kerak bo'lsa — avval `index.css` dagi `@theme` ga token qo'shing.
3. **Sarlavha va matn — `<Heading>` / `<Text>`** (`@/shared/ui/typography`). O'lcham/qalinlikni o'zingiz tanlamang.
4. **Server ma'lumoti faqat TanStack Query orqali** — `modules/<domain>/queries.ts` dagi hooklar. Komponent ichida `fetch`/`useEffect` bilan so'rov yo'q.
5. **Yo'llar `ROUTES` dan** (`@/shared/config/routes`), qo'lda `'/news/' + id` yozilmaydi.
6. **UI matnlari komponentga yozilmaydi** — `const t = useT()` (`@/shared/i18n/useT`) va `t.<bo'lim>.<kalit>`.
   Sayt 3 tilda: uz (asosiy), ru, en. Yangi matn avval `src/shared/i18n/messages/uz.ts` ga, keyin `ru.ts` va `en.ts` ga
   (TypeScript yo'q kalitni ko'rsatadi). Oʻzbekchada oʻ/gʻ uchun `ʻ` (U+02BB), apostrof uchun `ʼ` (U+02BC).
7. Yakunlashdan oldin `npm run build && npm run lint` ishga tushiring.

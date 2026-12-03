# Kod uslubi

## TypeScript

- `strict` rejim. `any` yo'q — noma'lum ma'lumot uchun `unknown` va tekshiruv.
- Backend javoblari uchun tiplar `modules/<domain>/types.ts` da, serializer nomi izohda.
  Backend `null` qaytarishi mumkin bo'lgan maydonlar — `string | null`.
- Faqat tip importi: `import type { X } from '...'` (`verbatimModuleSyntax`).
- `enum` yo'q — union (`type Tab = 'active' | 'past'`) yoki `as const` obyekt.
- Non-null `!` faqat `enabled` sharti bilan himoyalangan query ichida.

## React

- Faqat funksional komponentlar. Props uchun inline tip yoki shu fayldagi `interface XxxProps`.
- Sahifalar: `export default function XxxPage()` (lazy-load uchun). Qolganlari — named export.
- Bitta faylda bitta asosiy komponent; kichik yordamchi komponentlar (faqat shu faylda) — fayl pastida.
- Komponent faylidan komponent bo'lmagan narsa eksport qilinmaydi (Fast Refresh). Yordamchi funksiyalar —
  alohida `.ts` faylga.
- Formalar: boshqariladigan state o'rniga brauzerning `FormData` API'si (`new FormData(event.currentTarget)`).
  Validatsiya — HTML atributlari (`required`, `minLength`, `type="email"`, `pattern`).
- Brauzer imkoniyatlaridan foydalaning: `<details>`, `navigator.clipboard`, `Intl.NumberFormat`,
  `URLSearchParams`, `loading="lazy"`.
- `useEffect` ichida fetch qilinmaydi — TanStack Query.
- Har bir so'rov holatini ko'rsating: `isPending` → `Skeleton*`, `isError` → `QueryError`,
  bo'sh → `EmptyState`.
- Mutatsiyadan keyin foydalanuvchiga javob: `toast.success(...)` / `toast.error(error.message)` (sonner).

## Nomlash

| Nima | Qoida | Misol |
|---|---|---|
| Komponent fayli | PascalCase | `CompetitionCard.tsx` |
| shadcn fayllari | kebab-case (shadcn standarti) | `dropdown-menu.tsx` |
| Hook | `useXxx` | `useCompetition`, `useDebouncedValue` |
| API obyekti | `<domain>Api` | `competitionApi.detail(id)` |
| Kesh kalitlari | `<domain>Keys` | `competitionKeys.detail(id)` |
| Sahifa papkasi | kebab-case | `pages/user/my-competitions/` |
| Konstanta | UPPER_SNAKE | `PAGE_SIZE`, `ROUTES` |

## Matnlar

- UI matnlari komponentda yozilmaydi — `useT()` lug'atidan (uz / ru / en). Asosiy til — **o'zbek, lotin yozuvida**.
- `oʻ`, `gʻ` — `ʻ` (U+02BB, "turned comma"); tutuq belgisi — `ʼ` (U+02BC). Oddiy `'` emas.
  Misol: `Roʻyxatdan oʻtish`, `Eʼlon`, `Koʻp beriladigan savollar`.
- Sana: `formatDate()` → "8-dekabr 2026". Pul: `formatMoney()` → "360 000 soʻm". Son: `formatNumber()`.
- Kod izohlari o'zbek tilida, qisqa — "nima uchun"ni tushuntiradi, "nima"ni emas.

## Formatlash

- 2 bo'sh joy, bir tirnoq `'`, nuqtali vergulsiz, qator uzunligi ~130.
- Tailwind klasslari tartibi: layout → o'lcham → bo'shliq → fon/chegara → matn → holatlar.
- Shartli klasslar faqat `cn()` orqali (`@/shared/lib/utils`).

## Tekshiruv

Har bir vazifa oxirida:

```bash
npm run build   # tsc + vite
npm run lint    # oxlint, 0 ogohlantirish
```

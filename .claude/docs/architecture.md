# Arxitektura

## Papkalar

```
src/
├── app/                 # Ilova yig'ilishi — boshqa hech kim bu yerdan import qilmaydi
│   ├── App.tsx
│   ├── providers.tsx    # QueryClient, AuthProvider, Toaster
│   ├── router.tsx       # Barcha marshrutlar (user + admin)
│   ├── pages.ts         # Lazy-load qilingan sahifalar ro'yxati
│   └── styles/index.css # YAGONA CSS fayl: Tailwind tema tokenlari
│
├── layouts/             # Sahifa skeletlari
│   ├── UserLayout.tsx   # Header + <Outlet/> + Footer + MobileTabBar
│   └── AdminLayout.tsx  # Sidebar + topbar + <Outlet/>
│
├── widgets/             # Layoutga tegishli katta bloklar: Header, Footer, MobileTabBar
│
├── pages/
│   ├── user/<page>/     # Foydalanuvchi sahifalari
│   │   ├── <Name>Page.tsx        # default export — router shu faylni lazy-load qiladi
│   │   ├── sections/ | components/  # faqat shu sahifada ishlatiladigan qismlar
│   │   └── content.ts            # statik matnlar (bo'lsa)
│   └── admin/<page>/    # Admin sahifalari (xuddi shu qoida)
│
├── modules/             # Domen (biznes) qatlami — sahifalar orasida umumiy
│   ├── auth/            # api.ts, AuthProvider.tsx, context.ts (useAuth), guards.tsx
│   ├── account/         # profil, mamlakatlar, klublar
│   ├── competition/     # musobaqalar, natijalar, ro'yxatdan o'tish
│   └── news/
│       Har bir modul:  types.ts → api.ts → queries.ts → components/
│
└── shared/              # Domenga bog'liq bo'lmagan umumiy kod
    ├── api/             # http.ts (fetch wrapper, JWT refresh), tokenStorage, formData
    ├── config/          # env.ts, routes.ts (ROUTES), navigation.ts (menyular)
    ├── lib/             # utils.ts (cn), format.ts, media.ts, hooklar
    ├── ui/              # shadcn/ui komponentlari + typography.tsx (Heading, Text)
    └── components/      # ProRun'ga xos umumiy komponentlar (Logo, PageHeader, EmptyState, ...)
```

## Import qoidalari (qatlamlar)

Yuqoridagi qatlam pastdagini import qila oladi, aksincha **mumkin emas**:

```
app → layouts → pages → widgets → modules → shared
```

- `shared/*` hech qachon `modules`, `pages` dan import qilmaydi.
- `modules/a` boshqa `modules/b` dan faqat `types` / `api` / `queries` ni olishi mumkin (komponentini emas).
- Bir sahifaning `components/` papkasi boshqa sahifadan import qilinmaydi. Ikki sahifada kerak bo'lsa —
  `modules/<domain>/components/` yoki `shared/components/` ga ko'chiring.
- Har doim `@/` alias bilan import qiling (`@/shared/ui/button`), `../../..` emas. Bir papka ichida `./` mumkin.

## Ma'lumot oqimi

```
Komponent → useXxx() (modules/*/queries.ts) → xxxApi (modules/*/api.ts) → http() (shared/api/http.ts) → backend
```

- `queries.ts` da har bir modulning **kesh kalitlari** (`competitionKeys`, `newsKeys`, ...) bitta obyektda.
  Mutatsiyadan keyin aynan shu kalitlar bilan `invalidateQueries` qilinadi.
- `http()` JSON va `FormData` ni o'zi ajratadi, `auth: true` bo'lsa token qo'shadi va 401 da refresh qiladi.
  Refresh ham ishlamasa — sessiya tozalanadi (`onSessionExpired`).
- Xatolar `ApiError` sifatida keladi, `error.message` foydalanuvchiga ko'rsatishga tayyor.

## Tillar (i18n)

- `shared/i18n/language.ts` — joriy til (`uz` | `ru` | `en`), `localStorage` da saqlanadi, `<html lang>` ni yangilaydi.
- `shared/i18n/messages/{uz,ru,en}.ts` — lug'atlar. `uz.ts` — asosiy, `Messages` tipi undan olinadi.
  Son/ism qo'shiladigan matnlar — funksiya: `t.common.participants(count)` (rus ko'pligi `plural.ts` da).
- Komponentda: `const t = useT()`. React'dan tashqarida (http, shadcn sr-only): `getMessages()`.
- Til almashganda: `RouterProvider` `key={language}` bilan qayta quriladi, barcha so'rovlar qayta yuklanadi
  (`app/providers.tsx`), backend'ga `Accept-Language` yuboriladi, `localize()` tarjima maydonidan joriy tilni oladi.
- `formatDate` / `formatMoney` / `formatMonthKey` joriy tilda formatlaydi.
- Almashtirgich: `shared/components/LanguageSwitcher` (Header).

## Auth

- `useAuth()` → `{ user, status: 'loading' | 'authenticated' | 'guest', isAdmin, login, logout }`.
- Marshrut himoyasi `modules/auth/guards.tsx`: `RequireAuth`, `RequireAdmin`, `GuestOnly`.
- Login'dan keyin `?next=` ga qaytadi (`safeRedirect` — faqat ichki yo'llar).

## PWA (ilova sifatida o'rnatish)

- `vite-plugin-pwa` (`vite.config.ts`): manifest + Workbox service worker (`autoUpdate`). API so'rovlari keshlanmaydi.
- Ikonkalar `public/favicon.svg` dan: `npm run pwa:icons` (`pwa-assets.config.ts`).
- iOS meta teglari `index.html` da; `viewport-fit=cover` — pastki/yon qismlar `env(safe-area-inset-*)` bilan.
- O'rnatish taklifi: `shared/lib/installPrompt.ts` (Android `beforeinstallprompt`, iOS — qo'lda qadamlar)
  + `widgets/InstallAppBanner` (mobil, 30 kunga yopiladi). Service worker faqat HTTPS (yoki localhost) da ishlaydi.

## Yangi user sahifasi qo'shish

1. `src/pages/user/<nom>/<Nom>Page.tsx` — `export default function`.
2. `src/app/pages.ts` ga `lazy(() => import(...))` qo'shing.
3. `src/app/router.tsx` ga marshrut; himoya kerak bo'lsa `RequireAuth` ichiga.
4. `src/shared/config/routes.ts` ga `ROUTES.<nom>`; menyuda bo'lsa `navigation.ts` ga.
5. Sahifa boshida `useDocumentTitle('...')`, ichki sahifalarda `<PageHeader>`.
6. Ma'lumot kerak bo'lsa — avval `modules/<domain>/{types,api,queries}.ts`.

## Admin panel

- Marshrut: `/admin/*`, `RequireAdmin` → `AdminLayout`. Barcha admin sahifalari lazy — user bundle'iga tushmaydi.
- Menyu: `ADMIN_NAV` (`shared/config/navigation.ts`).
- Yangi bo'lim: `pages/admin/<nom>/` + `pages.ts` + `router.tsx` (admin children) + `ADMIN_NAV`.
- Admin API'lari user API'lari bilan bir modulda turadi (masalan `competitionApi.adminCreate`), lekin
  hooklari alohida nomlanadi: `useAdminCompetitions`.
- **Backend talabi:** `isAdmin` `user.is_staff` dan olinadi. Hozir `AccountProfileSerializer` bu maydonni
  qaytarmaydi — admin panel ishlashi uchun backendda qo'shish kerak (`api.md` ga qarang).

# ProRun dizayn tizimi

Manba: "ProRun redizayni — sahifalar va dizayn tizimi" hujjati va "ProRun — redizayn" canvas.
Barcha tokenlar `src/app/styles/index.css` da. **Stil faqat Tailwind utility klasslari va shadcn/ui orqali.**

## Shrift

- Butun sayt — **Inter** (400/500/600/700/800). Boshqa shrift ishlatilmaydi.
- Sarlavha/matn o'lchamini qo'lda tanlamang — `Heading` va `Text` (`@/shared/ui/typography`):

| Komponent | Variant | O'lcham / qalinlik | Qayerda |
|---|---|---|---|
| `<Heading variant="display">` | display | 38–60px / 800 | Bosh sahifa hero, "Biz haqimizda" |
| `<Heading variant="h1">` | h1 | 30–44px / 800 | Sahifa sarlavhasi (`PageHeader`) |
| `<Heading variant="h2">` | h2 | 24–32px / 800 | Bo'lim sarlavhasi (`SectionHeader`) |
| `<Heading variant="h3">` | h3 | 22px / 800 | Kartochka ichidagi bo'lim, EmptyState |
| `<Heading variant="title">` | title | 17px / 700 | Kartochka sarlavhasi |
| `<Text variant="lead">` | lead | 16–18px, muted | Sarlavha ostidagi kirish matni |
| `<Text>` | body | 16px | Asosiy matn |
| `<Text variant="sm">` / `caption` | | 14px / 13px | Izoh, sana, meta |
| `<Text variant="overline">` | | 12px / 700 UPPERCASE | Kichik yorliq |

`as` — semantik teg (`h1`…`h3`, `p`, `span`), `variant` — ko'rinish. Ular mustaqil: `<Heading as="h2" variant="h1">`.

## Ranglar (Tailwind klasslari)

| Token | Qiymat | Klass | Qayerda |
|---|---|---|---|
| Asosiy yashil | #00804A | `bg-primary`, `text-primary` | Tugma, havola (oq matn bilan 5.0:1) |
| Hover | #005F37 | `hover:bg-primary-hover` | |
| Brend yashil | #009D52 | `text-brand`, `bg-brand` | Logotip, progress chiziq |
| Yashil fon | #E8F6EE + #00703D | `bg-secondary text-secondary-foreground` | Badge, ikkinchi darajali tugma, faol menyu |
| Matn | #101828 | `text-foreground` | Sarlavha, asosiy matn |
| Ikkinchi matn | #475467 | `text-muted-foreground` | Izohlar |
| Uzun matn | #344054 | `text-body` | Maqola, menyu |
| Ikonka/placeholder | #667085 | `text-subtle` | |
| Sahifa foni | #F5F7FB | `bg-background` | `body` |
| Kartochka | #FFFFFF | `bg-card` | |
| Chip/track | #F2F4F7 | `bg-muted` | |
| Chegara | #E4E7EC | `border` (default) | Kartochka |
| Input chegarasi | #D0D5DD | `border-input` | Input, outline tugma |
| To'q blok | #101828 | `bg-ink`, `text-on-ink` | Footer, faol tab, aloqa kartochkasi |
| Xato | #B42318 | `text-destructive`, `bg-danger-soft` | |
| Ogohlantirish | #B54708 | `text-warning`, `bg-warning-soft` | "Kiritilmagan" |
| Teglar | | `bg-info-soft`, `bg-orange-soft`, `bg-purple-soft` (+ `-foreground`) | Yangilik kategoriyalari |
| Medal | | `bg-gold`, `bg-silver`, `bg-bronze` | 1–3 o'rin |

## Radius

| Klass | px | Qayerda |
|---|---|---|
| `rounded-md` | 10 | Menyu bandi, segment tab |
| `rounded-lg` | 12 | **Tugma, input** |
| `rounded-xl` | 16 | Kichik kartochka (fakt, masofa) |
| `rounded-card` | 20 | **Kartochka** |
| `rounded-3xl` | 24 | Katta blok (featured, auth kartochka) |
| `rounded-hero` | 28 | Hero, banner, profil sarlavhasi |
| `rounded-full` | — | Chip, badge, avatar |

## Layout

- Kontent: `page-container` utility — `max-w-[1280px] mx-auto px-4 md:px-8`.
- Bo'limlar orasida: `gap-[72px]` (mobil `gap-12`).
- Teginish maydoni **kamida 44px** (`h-11`): tugma, tab, ikonka-tugma.
- Mobil (< lg): Header menyusi yashiriladi, pastda `MobileTabBar`.

## Komponentlar

**shadcn/ui** (`@/shared/ui/*`) — ProRun'ga moslangan:

| Komponent | Variantlar |
|---|---|
| `Button` | `default` (yashil), `secondary` (yashil fon), `outline`, `white`, `outline-light`, `dark`, `ghost`, `link`, `destructive` · size: `sm` 44 / `default` 46 / `lg` 52 / `xl` 56 / `icon` |
| `Badge` | `default` (yashil), `solid`, `neutral`, `white`, `info`, `orange`, `purple`, `danger` · size: `sm` / `default` / `lg` |
| `Tabs` + `TabsList variant="segment"` | Oq fonli segment, faol — to'q (`bg-ink`) |
| `Card`, `Input`, `Textarea`, `Select`, `Dialog`, `Accordion`, `Progress`, `Skeleton`, `DropdownMenu`, `Sheet`, `Avatar`, `Breadcrumb` | |

Havola ko'rinishidagi tugma: `<Button asChild><Link to={...}>...</Link></Button>`.
Kartochka ichida tugma ko'rinishi kerak, lekin butun kartochka havola bo'lsa: `<span className={buttonVariants({...})}>`.

**ProRun komponentlari** (`@/shared/components/*`):

| Komponent | Vazifasi |
|---|---|
| `Logo` | SVG logotip, `variant="brand" \| "white"` |
| `PageHeader` | Ichki sahifa boshi: breadcrumb + H1 + lead + actions |
| `SectionHeader` | Bo'lim sarlavhasi + izoh + o'ng tomondagi harakat |
| `EmptyState` | Bo'sh holat: ikonka + sarlavha + izoh + tugma |
| `QueryError`, `SkeletonGrid`, `PageLoader` | Yuklanish/xato holatlari |
| `FilterChip` | Dumaloq filtr tugmasi |
| `SearchInput` | Ikonkali qidiruv maydoni |
| `FormField` | Label + boshqaruv + xato/izoh (render-prop) |
| `UserAvatar` | Rasm yoki bosh harflar |

Domen kartochkalari: `modules/competition/components/*` (`CompetitionCard`, `CompetitionMiniCard`,
`ResultCard`, `PlaceBadge`), `modules/news/components/NewsCard`.

## Ikonkalar

- UI ikonkalari: **lucide-react** (`import { Search } from 'lucide-react'`).
- Brend/ijtimoiy tarmoq ikonkalari: **react-icons/si** (`SiTelegram`, `SiInstagram`, `SiStrava`, ...).
- Emoji ishlatilmaydi. Bezak ikonkalarga `aria-hidden`, faqat ikonkali tugmaga `aria-label`.

## Qilmang

- `.css` fayl, CSS module, `styled-components` va h.k.
- `style={{ color: '#...' }}` — faqat dinamik qiymatlar uchun (`width: \`${percent}%\``).
- `text-[#00804A]` kabi xom hex — token qo'shing.
- Gradient fon, chap-chegarali kartochka, soyali "glassmorphism" — dizaynda yo'q.
- `div` ga `onClick` — haqiqiy `<button>` yoki `<a>`.

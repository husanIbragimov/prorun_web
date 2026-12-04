# Backend API (api.prorun.uz)

Backend repo: `../api.prorun.uz` (Django 4.2 + DRF + simplejwt). Swagger: dev rejimda `/`.
Bazaviy URL: `VITE_API_URL`. Ro'yxatlar odatda to'liq massiv; **istisno** — `participant/` (30 tadan sahifalangan).

> **Diqqat:** lokal `../api.prorun.uz` nusxasi 2023-yilniki, jonli `api.prorun.uz` ancha yangi.
> Haqiqiy javob shaklini jonli API'dan tekshiring. Quyidagi jadvallar jonli API bo'yicha (2026-12).

**Tarjima maydonlari:** `title`, `sub_title`, `period`, `about`, `details`, `category.title`, `distance` (ro'yxatda),
FAQ `title/description` va b. `{ "uz", "ru", "en" }` obyekt bo'lib keladi. `shared/api/localize.ts` `http()` ichida
ularni `uz` satriga aylantiradi (bo'sh bo'lsa `ru` → `en`). Tiplarda bu maydonlar `string | null`.

**HTML maydonlar:** `about`, `details`, FAQ `description`, yangilik `description` — CKEditor HTML.
Faqat `<RichText>` (`@/shared/components/RichText`, DOMPurify bilan tozalanadi) orqali ko'rsating; kartochkada — `htmlToText()`.

## Auth (JWT)

| Metod | Yo'l | Body | Izoh |
|---|---|---|---|
| POST | `/account/api/v1/register/` | **multipart**: first_name, last_name (lotin), phone_number, email, password (6–16), birthday, gender, size, country, avatar (majburiy) | SMS kod yuboradi |
| POST | `/account/api/v1/verify/` | multipart: phone_number, code | `is_verified = true` |
| POST | `/account/api/v1/re-verify-code/` | multipart: phone_number | Kodni qayta yuborish |
| POST | `/account/api/v1/login/` | JSON: phone_number (`+998XXXXXXXXX`), password | `{ success, phone_number, tokens: { access, refresh } }` |
| POST | `/token/api/refresh/` | JSON: refresh | `{ access, refresh }` (rotation yoqilgan) |
| DELETE | `/account/api/v1/logout/` | — | auth |
| PATCH | `/account/api/v1/forgot-password/<code>/` | JSON: code, password, password2 | Avval `re-verify-code` |

Header: `Authorization: Bearer <access>`. Access 10 kun, refresh 12 kun.

## Profil

| Metod | Yo'l | Javob |
|---|---|---|
| GET | `/account/api/v1/users/me/` | `Profile` (auth) |
| PATCH | `/account/api/v1/users/<phone_number>/` | **multipart**, faqat o'zi |
| GET | `/account/api/v1/history/<user_id>/` | `{ count, data: [{ month: "M-YYYY", results[] }] }` |
| GET | `/account/api/v1/countries/` | `Country[]` |
| GET | `/account/api/v1/sport-clubs/` | `SportClub[]` |

## Musobaqalar (`/competition/api/v1`)

| Metod | Yo'l | Izoh |
|---|---|---|
| GET | `/category/` | Kategoriyalar |
| GET | `/competitions/present/?category_id=` | Ro'yxat ochiq (`status=now`): `count`, `members`, `start_date`, `participant_images[]` |
| GET | `/competitions/future/?title=&category_id=` | `status=future`, `period`, `last_distance` |
| GET | `/competitions/past/?title=` | `status=past`, `distances[].participants.{all,male,female}` (top), `start_date`, `end_date` |
| GET | `/detail/<id>/` | To'liq: `status`, `amount`, `members`, `joiners_count`, `free_joiners_count`, `competition_maps`, `competition_texts` (FAQ), `about`/`details` (HTML), `regulation`, `offer` (fayl), `start_*`, `*_release_packs`, `joined_map_id` (token bilan; `null` — ro'yxatdan o'tmagan) |
| GET | `/participant/<competition_id>/?choice_id=&search=&page=` | Protokol, `{ count, next, previous, results[] }`; ishtirokchida `country_info`, `dorsal`, `bib`, `choice` |
| GET | `/choice/<competition_id>/` | Masofalar |
| GET | `/map-limits/<competition_id>/` | Masofa bo'yicha `limit`, `total_participants`, `price`, `is_full`, `prices[]` |
| POST | ~~`/join/<choice_id>/`~~ | **Jonli API'da yo'q.** Ro'yxatdan o'tish endi `payment/transaction/` orqali (to'lov) — frontend hali moslanmagan |
| GET | `/my-competitions/` | Faol (auth) |
| GET | `/my-old-competitions/` | O'tgan (auth) |
| GET | ~~`/participant/qrcode/<competition_id>/`~~ | **Jonli API'da yo'q** — QR-chipta manbasi aniqlanmagan |

## Kontent (`/content/api/v1`)

| GET | `/news/`, `/news/<id>/`, `/banner/`, `/partners/`, `/category/`, `/promotions/`, `/promotions/<id>/`, `/contacts-and-offer/` |
|---|---|
| POST? | `/volunteer/`, `/contact-us/`, `/sponsorship/` — aloqa formalari uchun (tekshirilmagan) |

## To'lov (`/payment`)

`transaction/`, `transaction/<id>/atmos-checkout/`, `receive-status/`, `webhook/atmos/` — Atmos orqali to'lov.
Body/javob shakli hali tekshirilmagan (auth kerak).

## Ma'lum kamchiliklar (backendda tuzatish kerak)

- **Admin:** `AccountProfileSerializer` `is_staff` ni qaytarmaydi → frontend `isAdmin` doim `false`.
  Admin panel uchun serializer'ga `is_staff` (read-only) qo'shish kerak.
- **Musobaqa rasmi:** `CompetitionDetailSerializer` da `image` yo'q — detail sahifa
  muqovasi `history_images` / `competition_maps[].maps` dan olinadi.
- **To'lov:** `Participant.payment_link` / `payment_status` serializer'larda chiqarilmaydi.
- **Aloqa formasi:** hozir `mailto:` ochadi; jonli API'da `content/api/v1/contact-us/` bor — moslash mumkin.
- **Media CORS:** `static.prorun.uz` `Access-Control-Allow-Origin` qaytarmaydi → Instagram story rasmi
  (`modules/competition/story.ts`, canvas) musobaqa fotosini chiza olmaydi va brend panelli variantga tushadi.
  nginx'da rasmlar uchun `add_header Access-Control-Allow-Origin *;` qo'shilsa, story'da foto chiqadi.
- **Prod'da `DEBUG=True`:** 404 sahifasi barcha URL'larni ko'rsatadi — backendda o'chirish kerak.
- Eski musobaqalarda matn faqat `ru` da bo'lishi mumkin — `localize` `ru` ga tushadi.

/**
 * Backend: api.prorun.uz (jonli API, 2026-12 holatiga tekshirilgan).
 * Tarjima maydonlari (`{ uz, ru, en }`) `shared/api/localize.ts` da satrga aylantiriladi — bu yerda `string`.
 */

export type CompetitionStatus = 'future' | 'now' | 'past'

export interface Category {
  id: number
  title: string | null
  icon: string | null
  svg: string | null
}

/** GET /competition/api/v1/competitions/present/ — ro'yxat ochiq musobaqalar */
export interface PresentCompetition {
  id: number
  title: string | null
  image: string | null
  category: Category | null
  distance: string | null
  /** Ro'yxatdan o'tganlar soni */
  count: number
  /** Ishtirokchilar limiti */
  members: number | null
  start_date: string | null
  /** Oxirgi ishtirokchilar avatarlari */
  participant_images: string[]
}

/** GET .../competitions/future/, my-competitions/ */
export interface FutureCompetition {
  id: number
  title: string | null
  image: string | null
  category: Category | null
  last_distance: string | null
  /** Sana matni: "8-dekabr" */
  period: string | null
  start_date?: string | null
}

export interface CountryInfo {
  name: string | null
  flag: string | null
}

export interface ParticipantResult {
  id: number
  position: number | null
  status_race: string | null
  full_name: string | null
  avatar: string | null
  country_info: CountryInfo | null
  bib: string | null
  chip: string | null
  personal_id: string | null
  /** Start raqami */
  dorsal: string | null
  distance: string | null
  duration: string | null
}

/** O'tgan musobaqa masofasi: g'oliblar jins bo'yicha */
export interface DistanceResults {
  id: number
  title: string | null
  filter_default: string | null
  svg: string | null
  participants: {
    all: ParticipantResult[]
    male: ParticipantResult[]
    female: ParticipantResult[]
  }
}

/** GET .../competitions/past/, my-old-competitions/ */
export interface PastCompetition {
  id: number
  title: string | null
  image: string | null
  category: Category | null
  start_date: string | null
  end_date: string | null
  competition_title: { id: number; title: string | null }[]
  distances: DistanceResults[]
}

export interface CompetitionText {
  id: number
  competition: number
  title: string | null
  link: string | null
  /** HTML yoki oddiy matn */
  description: string | null
}

/** Detail'dagi masofa (`choice_id` = shu `id`) */
export interface CompetitionMap {
  id: number
  title: string | null
  maps: string | null
  svg: string | null
  participants: ParticipantResult[]
}

export interface Partner {
  id: number
  name: string | null
  logo: string | null
}

/** GET .../detail/:id/ */
export interface CompetitionDetail {
  id: number
  status: CompetitionStatus
  title: string | null
  sub_title: string | null
  amount: number | null
  youtube: string | null
  media: string | null
  category_icon: string | null
  /** Sana matni: "6-dekabr 2026 yil" */
  period: string | null
  distance: string | null
  members: number | null
  joiners_count: number
  free_joiners_count: number
  where_is_ticket: string | null
  limit: string | null
  /** HTML */
  about: string | null
  /** Muhim eslatmalar, HTML */
  details: string | null
  link: string | null
  file: string | null
  /** Tuzilishi hali aniqlanmagan (hamma musobaqada bo'sh) */
  files: unknown[]
  prices: unknown[]
  partners: Partner[]
  /** Ro'yxatdan o'tilgan masofa id'si. Token bilan o'tmagan bo'lsa `false`, tokensiz `null` */
  joined_map_id: number | false | null
  history_images: { id: number; image: string | null; image_url: string | null }[]
  /** Nizom fayli */
  regulation: string | null
  /** Ommaviy oferta fayli */
  offer: string | null
  start_date: string | null
  start_address: string | null
  start_location: string | null
  date_release_packs: string | null
  period_release_packs: string | null
  address_release_packs: string | null
  location_release_packs: string | null
  competition_maps: CompetitionMap[]
  competition_texts: CompetitionText[]
}

/** GET .../participant/:competitionId/?choice_id=&search=&page= */
export interface ChoiceParticipant extends ParticipantResult {
  gender: string | null
  birthday: string | null
  is_active: boolean
  choice: { id: number; title: string | null } | null
}

/** DRF PageNumberPagination javobi */
export interface Paginated<T> {
  count: number
  next: string | null
  previous: string | null
  results: T[]
}

export interface ParticipantQr {
  id: number
  qr_code: string | null
}

export interface CompetitionFilters {
  category_id?: number
  title?: string
}

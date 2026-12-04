/** Backend: apps/account/api/v1/serializers.py, apps/account/models.py */

export type Gender = 'none' | 'male' | 'female'
export type ShirtSize = 'none' | 'xs' | 's' | 'm' | 'l' | 'xl' | 'xxl' | 'xxxl' | 'xxxxl'

/** Nomlari — `t.gender[gender]` */
export const GENDERS: Gender[] = ['none', 'male', 'female']

export const SHIRT_SIZES: ShirtSize[] = ['xs', 's', 'm', 'l', 'xl', 'xxl', 'xxxl', 'xxxxl']

/** Ko'rinadigan nom: `xxxl` → `3XL` — uzun "XXXXL" tor chipga sig'maydi */
export function shirtSizeLabel(size: ShirtSize) {
  const extra = size.match(/^(x{3,})l$/)
  return extra ? `${extra[1].length}XL` : size.toUpperCase()
}

/** Backend `validate_file_size` chegarasi */
export const MAX_AVATAR_MB = 5

/** GET /account/api/v1/users/me/ */
export interface Profile {
  id: number
  first_name: string | null
  last_name: string | null
  email: string | null
  phone_number: string
  avatar: string | null
  gender: Gender | null
  birthday: string | null
  country: number | null
  country_name: string | null
  address: number | null
  sport_club: number | null
  club_name: string | null
  size: ShirtSize | null
  date_login: string
  date_created: string
  country_info: { name: string | null; flag: string | null } | null
  /** Avatarning kichik nusxasi */
  thumbnail: string | null
  emergency_phone: string | null
  /**
   * Hozircha backend qaytarmaydi. Admin panel uchun AccountProfileSerializer'ga
   * `is_staff` qo'shilishi kerak — .claude/docs/api.md ga qarang.
   */
  is_staff?: boolean
}

export interface Country {
  id: number
  name: string | null
  flag: string | null
}

export interface SportClub {
  id: number
  name: string | null
  flag: string | null
}

export interface CompetitionResult {
  id: number
  title: string | null
  position: number | null
  category_name: string | null
  category_icon: string | null
  svg: string | null
  image: string | null
  duration: string | null
  created_at: string
}

/** GET /account/api/v1/history/:id/ */
export interface CompetitionHistory {
  id: number
  full_name: string | null
  avatar: string | null
  country: Country | null
  sport_club: string | null
  age: number | string
  thumbnail: string | null
  count: number
  data: { month: string; count: number; results: CompetitionResult[] }[]
}

export type ProfileUpdate = Partial<{
  first_name: string
  last_name: string
  email: string
  gender: Gender
  birthday: string
  size: ShirtSize
  country: number | ''
  sport_club: number | ''
  /** `''` — rasmni o'chirish (multipart'da bo'sh qiymat backendda `null` bo'ladi) */
  avatar: File | ''
}>

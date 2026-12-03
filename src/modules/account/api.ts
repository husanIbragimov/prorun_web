import { toFormData } from '@/shared/api/formData'
import { http } from '@/shared/api/http'
import type { CompetitionHistory, Country, Profile, ProfileUpdate, SportClub } from './types'

const BASE = '/account/api/v1'

export const accountApi = {
  me: () => http<Profile>(`${BASE}/users/me/`, { auth: true }),

  /** Backend faqat multipart qabul qiladi (MultiPartParser) */
  update: (phoneNumber: string, values: ProfileUpdate) =>
    http<Profile>(`${BASE}/users/${encodeURIComponent(phoneNumber)}/`, {
      method: 'PATCH',
      body: toFormData(values),
      auth: true,
    }),

  history: (userId: number) => http<CompetitionHistory>(`${BASE}/history/${userId}/`, { auth: true }),

  countries: () => http<Country[]>(`${BASE}/countries/`),

  sportClubs: () => http<SportClub[]>(`${BASE}/sport-clubs/`),
}


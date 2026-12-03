import { http } from '@/shared/api/http'
import type {
  Category,
  ChoiceParticipant,
  CompetitionDetail,
  CompetitionFilters,
  FutureCompetition,
  Paginated,
  ParticipantQr,
  PastCompetition,
  PresentCompetition,
} from './types'

const BASE = '/competition/api/v1'

export const competitionApi = {
  categories: () => http<Category[]>(`${BASE}/category/`),

  present: (filters: CompetitionFilters = {}) =>
    http<PresentCompetition[]>(`${BASE}/competitions/present/`, { query: { ...filters } }),

  future: (filters: CompetitionFilters = {}) =>
    http<FutureCompetition[]>(`${BASE}/competitions/future/`, { query: { ...filters } }),

  past: (filters: CompetitionFilters = {}) =>
    http<PastCompetition[]>(`${BASE}/competitions/past/`, { query: { ...filters } }),

  /** `auth` — `joined_map_id` to'g'ri kelishi uchun token bo'lsa yuboriladi */
  detail: (id: number) => http<CompetitionDetail>(`${BASE}/detail/${id}/`, { auth: true }),

  /** Sahifalangan (30 tadan) protokol */
  participants: (competitionId: number, choiceId: number, search?: string, page = 1) =>
    http<Paginated<ChoiceParticipant>>(`${BASE}/participant/${competitionId}/`, {
      query: { choice_id: choiceId, search, page },
      auth: true,
    }),

  join: (choiceId: number) => http<{ message: string }>(`${BASE}/join/${choiceId}/`, { method: 'POST', auth: true }),

  myActive: () => http<FutureCompetition[]>(`${BASE}/my-competitions/`, { auth: true }),

  myPast: () => http<PastCompetition[]>(`${BASE}/my-old-competitions/`, { auth: true }),

  qrCode: (competitionId: number) => http<ParticipantQr>(`${BASE}/participant/qrcode/${competitionId}/`, { auth: true }),
}

import { http } from '@/shared/api/http'
import type { Partner } from '@/modules/competition/types'
import type { News } from './types'

const BASE = '/content/api/v1'

export const newsApi = {
  list: () => http<News[]>(`${BASE}/news/`),
  detail: (id: number) => http<News>(`${BASE}/news/${id}/`),
  partners: () => http<Partner[]>(`${BASE}/partners/`),
}

import { ApiError } from './http'

/** DRF `{ field: ["xabar"] }` javobidan maydon xatolarini ajratadi — forma maydonlari ostida ko'rsatish uchun */
export function fieldErrors(error: unknown): Record<string, string> {
  if (!(error instanceof ApiError) || !error.data || typeof error.data !== 'object' || Array.isArray(error.data)) return {}
  const result: Record<string, string> = {}
  for (const [field, value] of Object.entries(error.data as Record<string, unknown>)) {
    const message = Array.isArray(value) ? value[0] : value
    if (typeof message === 'string') result[field] = message
  }
  return result
}

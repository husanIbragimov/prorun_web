import { env } from '@/shared/config/env'

/**
 * Backend ba'zan to'liq URL, ba'zan "/media/..." qaytaradi. Har doim to'liq URL qaytaramiz.
 */
export function mediaUrl(path: string | null | undefined): string | undefined {
  if (!path) return undefined
  if (/^https?:\/\//i.test(path) || path.startsWith('data:') || path.startsWith('blob:')) return path
  return `${env.apiUrl}${path.startsWith('/') ? '' : '/'}${path}`
}

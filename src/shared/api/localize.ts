import { getLanguage, LANGUAGES } from '@/shared/i18n/language'

const LANG_KEYS = new Set<string>(LANGUAGES)

/** `{ uz, ru, en }` ko'rinishidagi tarjima obyekti (modeltranslation) */
function isTranslation(value: Record<string, unknown>): boolean {
  const keys = Object.keys(value)
  return keys.length > 0 && keys.some((key) => key === 'uz' || key === 'ru') && keys.every((key) => LANG_KEYS.has(key))
}

/** Avval sayt tili, bo'sh bo'lsa qolganlari (uz → ru → en tartibida) */
function pick(value: Record<string, unknown>): unknown {
  const current = getLanguage()
  for (const lang of [current, ...LANGUAGES.filter((lang) => lang !== current)]) {
    const text = value[lang]
    if (text !== null && text !== undefined && text !== '') return text
  }
  return null
}

/**
 * Backend tarjima qilinadigan maydonlarni (`title`, `period`, `about`, ...) `{ uz, ru, en }` obyekt
 * sifatida qaytaradi. Tiplar va komponentlar oddiy satr kutadi — javobni shu yerda bir marta o'zgartiramiz.
 * Til almashganda so'rovlar qayta yuklanadi (`app/providers.tsx`).
 */
export function localize(data: unknown): unknown {
  if (Array.isArray(data)) return data.map(localize)
  if (data && typeof data === 'object') {
    const record = data as Record<string, unknown>
    if (isTranslation(record)) return pick(record)
    return Object.fromEntries(Object.entries(record).map(([key, value]) => [key, localize(value)]))
  }
  return data
}

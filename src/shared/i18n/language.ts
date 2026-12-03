/**
 * Sayt tili. React'dan tashqarida ham kerak (http, localize, format) — shuning uchun
 * holat modul darajasida saqlanadi, komponentlar `useLanguage()` orqali obuna bo'ladi.
 */
export const LANGUAGES = ['uz', 'ru', 'en'] as const
export type Language = (typeof LANGUAGES)[number]

export const DEFAULT_LANGUAGE: Language = 'uz'

export const LANGUAGE_NAMES: Record<Language, string> = {
  uz: 'Oʻzbekcha',
  ru: 'Русский',
  en: 'English',
}

/** Intl API'lari uchun lokal */
export const INTL_LOCALES: Record<Language, string> = {
  uz: 'uz-Latn-UZ',
  ru: 'ru-RU',
  en: 'en-GB',
}

const STORAGE_KEY = 'prorun.language'

function isLanguage(value: unknown): value is Language {
  return typeof value === 'string' && (LANGUAGES as readonly string[]).includes(value)
}

function readStored(): Language {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    return isLanguage(stored) ? stored : DEFAULT_LANGUAGE
  } catch {
    return DEFAULT_LANGUAGE
  }
}

let current: Language = readStored()
const listeners = new Set<() => void>()

if (typeof document !== 'undefined') document.documentElement.lang = current

export function getLanguage(): Language {
  return current
}

export function setLanguage(language: Language) {
  if (language === current) return
  current = language
  try {
    localStorage.setItem(STORAGE_KEY, language)
  } catch {
    // Xususiy rejimda localStorage yopiq bo'lishi mumkin — til faqat shu sessiyada saqlanadi
  }
  document.documentElement.lang = language
  listeners.forEach((listener) => listener())
}

export function subscribeLanguage(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

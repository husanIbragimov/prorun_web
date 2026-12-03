import { getLanguage, type Language } from '@/shared/i18n/language'

/** "8-dekabr" — kelishik shakli (ru: "8 декабря") */
const MONTHS: Record<Language, readonly string[]> = {
  uz: ['yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun', 'iyul', 'avgust', 'sentabr', 'oktabr', 'noyabr', 'dekabr'],
  ru: ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'],
  en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
}

/** "Mart 2024" — bosh kelishik (ru: "Март 2024") */
const MONTHS_NOMINATIVE: Record<Language, readonly string[]> = {
  ...MONTHS,
  ru: ['январь', 'февраль', 'март', 'апрель', 'май', 'июнь', 'июль', 'август', 'сентябрь', 'октябрь', 'ноябрь', 'декабрь'],
}

const MONTHS_SHORT: Record<Language, readonly string[]> = {
  uz: ['YAN', 'FEV', 'MAR', 'APR', 'MAY', 'IYN', 'IYL', 'AVG', 'SEN', 'OKT', 'NOY', 'DEK'],
  ru: ['ЯНВ', 'ФЕВ', 'МАР', 'АПР', 'МАЙ', 'ИЮН', 'ИЮЛ', 'АВГ', 'СЕН', 'ОКТ', 'НОЯ', 'ДЕК'],
  en: ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'],
}

const MONEY: Record<Language, { free: string; currency: string }> = {
  uz: { free: 'Bepul', currency: 'soʻm' },
  ru: { free: 'Бесплатно', currency: 'сум' },
  en: { free: 'Free', currency: 'UZS' },
}

function toDate(value: string | Date | null | undefined): Date | null {
  if (!value) return null
  const date = value instanceof Date ? value : new Date(value)
  return Number.isNaN(date.getTime()) ? null : date
}

/** uz: "8-dekabr 2026", ru: "8 декабря 2026", en: "8 December 2026". `withYear=false` — yilsiz */
export function formatDate(value: string | Date | null | undefined, withYear = true): string {
  const date = toDate(value)
  if (!date) return ''
  const language = getLanguage()
  const separator = language === 'uz' ? '-' : ' '
  const base = `${date.getDate()}${separator}${MONTHS[language][date.getMonth()]}`
  return withYear ? `${base} ${date.getFullYear()}` : base
}

/** Kalendar belgisi uchun: { day: "06", month: "DEK" } */
export function dateParts(value: string | Date | null | undefined) {
  const date = toDate(value)
  if (!date) return null
  return {
    day: String(date.getDate()).padStart(2, '0'),
    month: MONTHS_SHORT[getLanguage()][date.getMonth()],
  }
}

/** "2024-03" yoki "3-2024" → "Mart 2024" */
export function formatMonthKey(key: string): string {
  const [a, b] = key.split('-').map(Number)
  const [month, year] = a > 12 ? [b, a] : [a, b]
  const name = MONTHS_NOMINATIVE[getLanguage()][month - 1]
  if (!name) return key
  return `${name[0].toUpperCase()}${name.slice(1)} ${year}`
}

const moneyFormatter = new Intl.NumberFormat('ru-RU', { maximumFractionDigits: 0 })

/** 360000 → "360 000 soʻm" */
export function formatMoney(amount: number | null | undefined): string {
  if (amount == null) return ''
  const { free, currency } = MONEY[getLanguage()]
  if (amount === 0) return free
  return `${moneyFormatter.format(amount)} ${currency}`
}

const numberFormatter = new Intl.NumberFormat('ru-RU')

export function formatNumber(value: number): string {
  return numberFormatter.format(value)
}

/** "Xusan Ibragimov" → "XI" */
export function initials(name: string | null | undefined): string {
  if (!name) return '?'
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('')
}

/** "21 km", "5K", "600 m" → kilometrlarda son. Aniqlab bo'lmasa 0. */
export function parseDistanceKm(title: string | null | undefined): number {
  if (!title) return 0
  const match = title.replace(',', '.').match(/(\d+(?:\.\d+)?)\s*(km|k|m)?/i)
  if (!match) return 0
  const value = Number(match[1])
  const unit = match[2]?.toLowerCase()
  if (unit === 'm') return value / 1000
  return value
}

/** "01:23:45" → "1:23:45", bo'sh bo'lsa "—" */
export function formatDuration(value: string | null | undefined): string {
  if (!value) return '—'
  return value.replace(/^0(\d):/, '$1:').split('.')[0]
}

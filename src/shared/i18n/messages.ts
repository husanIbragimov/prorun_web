import { getLanguage, type Language } from './language'
import { en } from './messages/en'
import { ru } from './messages/ru'
import { uz, type Messages } from './messages/uz'

export type { Messages }

export const MESSAGES: Record<Language, Messages> = { uz, ru, en }

/** React'dan tashqarida (http, toast'lar) joriy til matnlari */
export function getMessages(): Messages {
  return MESSAGES[getLanguage()]
}

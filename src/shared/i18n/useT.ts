import { useSyncExternalStore } from 'react'
import { getLanguage, subscribeLanguage, type Language } from './language'
import { MESSAGES, type Messages } from './messages'

/** Joriy til; o'zgarganda komponent qayta chiziladi */
export function useLanguage(): Language {
  return useSyncExternalStore(subscribeLanguage, getLanguage, getLanguage)
}

/** Joriy til matnlari: `const t = useT()` → `t.nav.events` */
export function useT(): Messages {
  return MESSAGES[useLanguage()]
}

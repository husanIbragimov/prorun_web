import { useSyncExternalStore } from 'react'

/** Chrome/Android'ning `beforeinstallprompt` hodisasi (standart DOM tiplarida yo'q) */
interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>
}

/**
 * - `prompt` — brauzer o'zining "O'rnatish" oynasini ko'rsata oladi (Android Chrome, Edge, Samsung).
 * - `ios` — iOS'da bunday API yo'q: foydalanuvchi "Ulashish → Bosh ekranga qo'shish" ni o'zi bosadi.
 * - `none` — allaqachon o'rnatilgan, yoki brauzer qo'llamaydi.
 */
export type InstallMode = 'prompt' | 'ios' | 'none'

const DISMISS_KEY = 'prorun.installDismissedAt'
const DISMISS_DAYS = 30

let deferred: BeforeInstallPromptEvent | null = null
let installed = false
const listeners = new Set<() => void>()

function emit() {
  listeners.forEach((listener) => listener())
}

// Hodisa sahifa yuklanishi bilan keladi — React chizilishidan oldin ushlab qolamiz
if (typeof window !== 'undefined') {
  window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault()
    deferred = event as BeforeInstallPromptEvent
    emit()
  })
  window.addEventListener('appinstalled', () => {
    deferred = null
    installed = true
    emit()
  })
}

function isStandalone(): boolean {
  const nav = navigator as Navigator & { standalone?: boolean }
  return window.matchMedia('(display-mode: standalone)').matches || nav.standalone === true
}

function isIos(): boolean {
  const ua = navigator.userAgent
  // iPadOS 13+ o'zini Mac deb ko'rsatadi — sensorli ekran orqali ajratamiz
  return /iphone|ipad|ipod/i.test(ua) || (/macintosh/i.test(ua) && navigator.maxTouchPoints > 1)
}

function isDismissed(): boolean {
  try {
    const at = Number(localStorage.getItem(DISMISS_KEY))
    return at > 0 && Date.now() - at < DISMISS_DAYS * 24 * 60 * 60 * 1000
  } catch {
    return false
  }
}

let dismissed = isDismissed()

function getMode(): InstallMode {
  if (installed || dismissed || isStandalone()) return 'none'
  if (deferred) return 'prompt'
  return isIos() ? 'ios' : 'none'
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

/** Tizimning o'rnatish oynasini ochadi; foydalanuvchi rozi bo'lsa `true` */
async function install(): Promise<boolean> {
  if (!deferred) return false
  const event = deferred
  deferred = null
  await event.prompt()
  const { outcome } = await event.userChoice
  emit()
  return outcome === 'accepted'
}

/** Taklifni 30 kunga yashiradi */
function dismiss() {
  dismissed = true
  try {
    localStorage.setItem(DISMISS_KEY, String(Date.now()))
  } catch {
    // Maxfiy rejimda localStorage yopiq bo'lishi mumkin — joriy sessiyada yashirish yetarli
  }
  emit()
}

export function useInstallPrompt() {
  const mode = useSyncExternalStore(subscribe, getMode, () => 'none' as const)
  return { mode, install, dismiss }
}

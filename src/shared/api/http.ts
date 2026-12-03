import { env } from '@/shared/config/env'
import { getLanguage } from '@/shared/i18n/language'
import { getMessages } from '@/shared/i18n/messages'
import { localize } from './localize'
import { tokenStorage, type AuthTokens } from './tokenStorage'

/** Backenddan kelgan xatolik. `message` foydalanuvchiga ko'rsatishga tayyor. */
export class ApiError extends Error {
  readonly status: number
  readonly data: unknown

  constructor(status: number, data: unknown) {
    super(extractMessage(data) ?? getMessages().common.requestFailed(status))
    this.name = 'ApiError'
    this.status = status
    this.data = data
  }
}

type QueryValue = string | number | boolean | null | undefined

export interface RequestOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'
  /** Oddiy obyekt JSON bo'lib, FormData esa multipart bo'lib yuboriladi */
  body?: unknown
  query?: Record<string, QueryValue>
  /** true — Authorization sarlavhasini qo'shadi va 401 da tokenni yangilaydi */
  auth?: boolean
  signal?: AbortSignal
}

/** Tokenni yangilash bir vaqtda faqat bir marta bajarilishi uchun */
let refreshPromise: Promise<AuthTokens | null> | null = null

/** Sessiya tugaganda (refresh ham yaroqsiz) chaqiriladi — AuthProvider obuna bo'ladi */
const sessionExpiredListeners = new Set<() => void>()

export function onSessionExpired(listener: () => void) {
  sessionExpiredListeners.add(listener)
  return () => {
    sessionExpiredListeners.delete(listener)
  }
}

export async function http<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const response = await send(path, options)

  if (response.status === 401 && options.auth) {
    const tokens = await refreshTokens()
    if (tokens) return parse<T>(await send(path, options))
    tokenStorage.clear()
    sessionExpiredListeners.forEach((listener) => listener())
  }

  return parse<T>(response)
}

function buildUrl(path: string, query?: RequestOptions['query']): string {
  const url = new URL(`${env.apiUrl}${path}`)
  if (query) {
    for (const [key, value] of Object.entries(query)) {
      if (value !== undefined && value !== null && value !== '') url.searchParams.set(key, String(value))
    }
  }
  return url.toString()
}

function send(path: string, { method = 'GET', body, query, auth, signal }: RequestOptions) {
  // Backend (Django LocaleMiddleware) xabarlarini shu tilda qaytaradi
  const headers = new Headers({ Accept: 'application/json', 'Accept-Language': getLanguage() })
  let payload: BodyInit | undefined

  if (body instanceof FormData) {
    payload = body
  } else if (body !== undefined) {
    headers.set('Content-Type', 'application/json')
    payload = JSON.stringify(body)
  }

  const access = tokenStorage.get()?.access
  if (auth && access) headers.set('Authorization', `Bearer ${access}`)

  return fetch(buildUrl(path, query), { method, headers, body: payload, signal })
}

async function parse<T>(response: Response): Promise<T> {
  const text = await response.text()
  const data: unknown = text ? localize(safeJson(text)) : null
  if (!response.ok) throw new ApiError(response.status, data)
  return data as T
}

function safeJson(text: string): unknown {
  try {
    return JSON.parse(text)
  } catch {
    return text
  }
}

async function refreshTokens(): Promise<AuthTokens | null> {
  const refresh = tokenStorage.get()?.refresh
  if (!refresh) return null

  refreshPromise ??= fetch(buildUrl('/token/api/refresh/'), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ refresh }),
  })
    .then(async (response) => {
      if (!response.ok) return null
      const data = (await response.json()) as Partial<AuthTokens>
      if (!data.access) return null
      const tokens = { access: data.access, refresh: data.refresh ?? refresh }
      tokenStorage.set(tokens)
      return tokens
    })
    .catch(() => null)
    .finally(() => {
      refreshPromise = null
    })

  return refreshPromise
}

/** DRF xatolik formatlaridan birinchi o'qiladigan xabarni ajratib oladi */
function extractMessage(data: unknown): string | undefined {
  if (!data) return undefined
  if (typeof data === 'string') return data.length < 200 ? data : undefined
  if (Array.isArray(data)) return extractMessage(data[0])
  if (typeof data === 'object') {
    const record = data as Record<string, unknown>
    for (const key of ['message', 'detail', 'error', 'non_field_errors']) {
      const message = extractMessage(record[key])
      if (message) return message
    }
    for (const [field, value] of Object.entries(record)) {
      if (field === 'success' || field === 'status') continue
      const message = extractMessage(value)
      if (message) return `${field}: ${message}`
    }
  }
  return undefined
}

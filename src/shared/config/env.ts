const apiUrl = (import.meta.env.VITE_API_URL ?? 'https://api.prorun.uz').replace(/\/+$/, '')

export const env = {
  apiUrl,
  isDev: import.meta.env.DEV,
} as const

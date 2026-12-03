const ACCESS_KEY = 'prorun.access'
const REFRESH_KEY = 'prorun.refresh'

export interface AuthTokens {
  access: string
  refresh: string
}

export const tokenStorage = {
  get(): AuthTokens | null {
    const access = localStorage.getItem(ACCESS_KEY)
    const refresh = localStorage.getItem(REFRESH_KEY)
    return access && refresh ? { access, refresh } : null
  },
  set(tokens: AuthTokens) {
    localStorage.setItem(ACCESS_KEY, tokens.access)
    localStorage.setItem(REFRESH_KEY, tokens.refresh)
  },
  clear() {
    localStorage.removeItem(ACCESS_KEY)
    localStorage.removeItem(REFRESH_KEY)
  },
}

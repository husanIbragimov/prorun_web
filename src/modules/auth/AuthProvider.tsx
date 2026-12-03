import { useQuery, useQueryClient } from '@tanstack/react-query'
import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { accountApi } from '@/modules/account/api'
import { accountKeys } from '@/modules/account/queries'
import { competitionKeys } from '@/modules/competition/queries'
import { onSessionExpired } from '@/shared/api/http'
import { tokenStorage } from '@/shared/api/tokenStorage'
import { authApi, normalizePhone } from './api'
import { AuthContext, type AuthContextValue } from './context'

export function AuthProvider({ children }: { children: ReactNode }) {
  const queryClient = useQueryClient()
  const [hasTokens, setHasTokens] = useState(() => tokenStorage.get() !== null)

  const meQuery = useQuery({
    queryKey: accountKeys.me(),
    queryFn: accountApi.me,
    enabled: hasTokens,
    staleTime: 5 * 60_000,
    retry: false,
  })

  const clearSession = useCallback(() => {
    tokenStorage.clear()
    setHasTokens(false)
    queryClient.removeQueries({ queryKey: accountKeys.all })
    queryClient.removeQueries({ queryKey: competitionKeys.my() })
  }, [queryClient])

  useEffect(() => onSessionExpired(clearSession), [clearSession])

  const login = useCallback<AuthContextValue['login']>(
    async (phone, password) => {
      const { tokens } = await authApi.login(normalizePhone(phone), password)
      tokenStorage.set(tokens)
      setHasTokens(true)
      await queryClient.fetchQuery({ queryKey: accountKeys.me(), queryFn: accountApi.me })
    },
    [queryClient],
  )

  const logout = useCallback(async () => {
    try {
      await authApi.logout()
    } catch {
      // Token allaqachon yaroqsiz bo'lsa ham lokal sessiyani tozalaymiz
    }
    clearSession()
  }, [clearSession])

  const value = useMemo<AuthContextValue>(() => {
    const user = hasTokens ? (meQuery.data ?? null) : null
    const status = !hasTokens ? 'guest' : meQuery.isPending ? 'loading' : user ? 'authenticated' : 'guest'
    return { user, status, login, logout, isAdmin: Boolean(user?.is_staff) }
  }, [hasTokens, meQuery.data, meQuery.isPending, login, logout])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

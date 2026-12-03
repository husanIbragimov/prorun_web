import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import type { ReactNode } from 'react'
import { AuthProvider } from '@/modules/auth/AuthProvider'
import { ApiError } from '@/shared/api/http'
import { subscribeLanguage } from '@/shared/i18n/language'
import { Toaster } from '@/shared/ui/sonner'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60_000,
      refetchOnWindowFocus: false,
      // 4xx xatolarda qayta urinish foydasiz
      retry: (failureCount, error) => !(error instanceof ApiError && error.status < 500) && failureCount < 2,
    },
  },
})

// Backend tarjima maydonlari javobni o'qishda tanlanadi — til almashganda hamma ma'lumot qayta yuklanadi
subscribeLanguage(() => {
  void queryClient.invalidateQueries()
})

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        {children}
        <Toaster />
      </AuthProvider>
    </QueryClientProvider>
  )
}

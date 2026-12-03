import { RouterProvider } from 'react-router-dom'
import { useLanguage } from '@/shared/i18n/useT'
import { AppProviders } from './providers'
import { router } from './router'

export function App() {
  // Til almashganda sahifalar qayta quriladi — sana/pul formatlari ham yangi tilda chiqadi
  const language = useLanguage()

  return (
    <AppProviders>
      <RouterProvider key={language} router={router} />
    </AppProviders>
  )
}

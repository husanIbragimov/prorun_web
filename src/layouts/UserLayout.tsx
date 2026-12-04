import { Suspense, useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { PageLoader } from '@/shared/components/QueryState'
import { useT } from '@/shared/i18n/useT'
import { Footer } from '@/widgets/Footer'
import { Header } from '@/widgets/Header'
import { InstallAppBanner } from '@/widgets/InstallAppBanner'
import { MobileTabBar } from '@/widgets/MobileTabBar'

/** Foydalanuvchi sayti: Header + sahifa + Footer (+ mobil tab bar) */
export function UserLayout() {
  const { pathname } = useLocation()
  const t = useT()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])

  return (
    <div className="flex min-h-svh flex-col pb-16 lg:pb-0">
      <a
        href="#main"
        className="sr-only z-50 rounded-md bg-primary px-4 py-2 text-white focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
      >
        {t.nav.skipToContent}
      </a>
      <Header />
      <main id="main" className="flex-1">
        <InstallAppBanner />
        <Suspense fallback={<PageLoader />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <MobileTabBar />
    </div>
  )
}

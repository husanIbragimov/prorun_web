import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { PageLoader } from '@/shared/components/QueryState'
import { ROUTES } from '@/shared/config/routes'
import { useAuth } from './context'

/** Faqat tizimga kirgan foydalanuvchilar uchun. Aks holda login sahifasiga, qaytish manzili bilan. */
export function RequireAuth() {
  const { status } = useAuth()
  const location = useLocation()

  if (status === 'loading') return <PageLoader />
  if (status === 'guest') {
    const next = `${location.pathname}${location.search}`
    return <Navigate to={`${ROUTES.login}?next=${encodeURIComponent(next)}`} replace />
  }
  return <Outlet />
}

/** Admin panel uchun: `is_staff` foydalanuvchilar. */
export function RequireAdmin() {
  const { status, isAdmin } = useAuth()

  if (status === 'loading') return <PageLoader />
  if (status === 'guest') return <Navigate to={`${ROUTES.login}?next=${ROUTES.admin}`} replace />
  if (!isAdmin) return <Navigate to={ROUTES.home} replace />
  return <Outlet />
}

/** Login/register sahifalari — kirgan foydalanuvchini profilga yo'naltiradi */
export function GuestOnly() {
  const { status } = useAuth()
  if (status === 'loading') return <PageLoader />
  if (status === 'authenticated') return <Navigate to={ROUTES.profile} replace />
  return <Outlet />
}

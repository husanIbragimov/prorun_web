import { ArrowLeft } from 'lucide-react'
import { Suspense } from 'react'
import { Link, NavLink, Outlet } from 'react-router-dom'
import { useAuth } from '@/modules/auth/context'
import { Logo } from '@/shared/components/Logo'
import { PageLoader } from '@/shared/components/QueryState'
import { UserAvatar } from '@/shared/components/UserAvatar'
import { ADMIN_NAV } from '@/shared/config/navigation'
import { ROUTES } from '@/shared/config/routes'
import { useT } from '@/shared/i18n/useT'
import { cn } from '@/shared/lib/utils'

/**
 * Admin panel skeleti: chap sidebar + kontent. Foydalanuvchi saytidan alohida layout,
 * sahifalari lazy-load qilinadi — oddiy foydalanuvchi bundle'iga tushmaydi.
 */
export function AdminLayout() {
  const { user } = useAuth()
  const t = useT()

  return (
    <div className="flex min-h-svh bg-background">
      <aside className="hidden w-64 shrink-0 flex-col border-r bg-card p-4 md:flex">
        <Link to={ROUTES.admin} className="mb-6 flex items-center gap-2 px-2 py-1">
          <Logo className="h-8" />
          <span className="rounded-md bg-ink px-2 py-0.5 text-xs font-bold text-white">Admin</span>
        </Link>
        <nav aria-label={t.nav.adminMenu} className="flex flex-col gap-1">
          {ADMIN_NAV.map(({ labelKey, to, end, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                cn(
                  'flex h-11 items-center gap-3 rounded-md px-3 text-[15px] font-medium text-body hover:bg-muted hover:text-foreground',
                  isActive && 'bg-secondary font-semibold text-secondary-foreground hover:bg-secondary',
                )
              }
            >
              <Icon className="size-[18px]" aria-hidden />
              {t.nav[labelKey]}
            </NavLink>
          ))}
        </nav>
        <Link to={ROUTES.home} className="mt-auto flex h-11 items-center gap-2 px-3 text-sm font-semibold">
          <ArrowLeft className="size-4" aria-hidden /> {t.nav.backToSite}
        </Link>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-16 items-center justify-end gap-3 border-b bg-card px-6">
          <span className="text-sm font-semibold">{user?.first_name}</span>
          <UserAvatar src={user?.avatar} name={user?.first_name} />
        </header>
        <main className="flex-1 p-6">
          <Suspense fallback={<PageLoader />}>
            <Outlet />
          </Suspense>
        </main>
      </div>
    </div>
  )
}

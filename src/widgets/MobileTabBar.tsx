import { NavLink } from 'react-router-dom'
import { MOBILE_NAV } from '@/shared/config/navigation'
import { useT } from '@/shared/i18n/useT'
import { cn } from '@/shared/lib/utils'

/** Mobil (lg dan kichik) ekranlar uchun pastki navigatsiya */
export function MobileTabBar() {
  const t = useT()

  return (
    <nav
      aria-label={t.nav.mobileMenu}
      className="fixed inset-x-0 bottom-0 z-40 border-t bg-card pb-[env(safe-area-inset-bottom)] lg:hidden"
    >
      <ul className="mx-auto grid max-w-lg grid-cols-5">
        {MOBILE_NAV.map(({ labelKey, to, end, icon: Icon }) => (
          <li key={to}>
            <NavLink
              to={to}
              end={end}
              className={({ isActive }) =>
                cn(
                  'flex h-16 flex-col items-center justify-center gap-1 text-[11px] font-semibold',
                  isActive ? 'text-primary' : 'text-muted-foreground hover:text-foreground',
                )
              }
            >
              <Icon className="size-[22px]" aria-hidden />
              {t.nav[labelKey]}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}

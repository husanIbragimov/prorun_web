import { LogOut, Medal, Settings, ShieldCheck, User } from 'lucide-react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '@/modules/auth/context'
import { LanguageSwitcher } from '@/shared/components/LanguageSwitcher'
import { Logo } from '@/shared/components/Logo'
import { UserAvatar } from '@/shared/components/UserAvatar'
import { MAIN_NAV } from '@/shared/config/navigation'
import { ROUTES } from '@/shared/config/routes'
import { useT } from '@/shared/i18n/useT'
import { cn } from '@/shared/lib/utils'
import { Button } from '@/shared/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/shared/ui/dropdown-menu'
import { Skeleton } from '@/shared/ui/skeleton'

export function Header() {
  const t = useT()

  return (
    <header className="sticky top-0 z-40 border-b bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/85">
      <div className="page-container flex min-h-16 items-center gap-7 md:min-h-[76px]">
        <Link to={ROUTES.home} aria-label={t.nav.home} className="py-2">
          <Logo className="h-9 md:h-10" />
        </Link>

        <nav aria-label={t.nav.mainMenu} className="hidden flex-1 gap-1 lg:flex">
          {MAIN_NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                cn(
                  'rounded-md px-3.5 py-2.5 text-[15px] font-medium text-body transition-colors hover:bg-muted hover:text-foreground',
                  isActive && 'bg-secondary font-semibold text-secondary-foreground hover:bg-secondary hover:text-secondary-foreground',
                )
              }
            >
              {t.nav[item.labelKey]}
            </NavLink>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-1.5 sm:gap-2.5">
          <LanguageSwitcher />
          <UserMenu />
        </div>
      </div>
    </header>
  )
}

function UserMenu() {
  const { user, status, isAdmin, logout } = useAuth()
  const navigate = useNavigate()
  const t = useT()

  if (status === 'loading') return <Skeleton className="h-11 w-32 rounded-full" />

  if (!user) {
    return (
      <>
        <Button asChild variant="ghost" size="sm" className="hidden sm:inline-flex">
          <Link to={ROUTES.register}>{t.nav.register}</Link>
        </Button>
        <Button asChild size="sm">
          <Link to={ROUTES.login}>{t.nav.login}</Link>
        </Button>
      </>
    )
  }

  const fullName = [user.first_name, user.last_name].filter(Boolean).join(' ')

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label={t.nav.profileMenu}
        className="flex h-11 items-center gap-2.5 rounded-full border py-0 pr-1.5 pl-1 text-foreground outline-none hover:bg-muted focus-visible:ring-[3px] focus-visible:ring-ring/40"
      >
        <UserAvatar src={user.avatar} name={fullName} />
        <span className="hidden pr-2 text-sm font-semibold sm:inline">{user.first_name}</span>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56 rounded-xl p-1.5">
        <DropdownMenuLabel className="flex flex-col">
          <span className="font-semibold">{fullName}</span>
          <span className="text-xs font-normal text-muted-foreground">{user.phone_number}</span>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem onSelect={() => navigate(ROUTES.profile)}>
          <User /> {t.nav.profile}
        </DropdownMenuItem>
        <DropdownMenuItem onSelect={() => navigate(ROUTES.medals)}>
          <Medal /> {t.nav.medals}
        </DropdownMenuItem>
        <DropdownMenuItem onSelect={() => navigate(ROUTES.settings)}>
          <Settings /> {t.nav.settings}
        </DropdownMenuItem>
        {isAdmin && (
          <DropdownMenuItem onSelect={() => navigate(ROUTES.admin)}>
            <ShieldCheck /> {t.nav.admin}
          </DropdownMenuItem>
        )}
        <DropdownMenuSeparator />
        <DropdownMenuItem
          variant="destructive"
          onSelect={async () => {
            await logout()
            navigate(ROUTES.home)
          }}
        >
          <LogOut /> {t.nav.logout}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

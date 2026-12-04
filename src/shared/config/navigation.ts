import {
  CalendarDays,
  Flag,
  History,
  House,
  LayoutGrid,
  Medal,
  Newspaper,
  Settings,
  User,
  Users,
  type LucideIcon,
} from 'lucide-react'
import type { Messages } from '@/shared/i18n/messages'
import { ROUTES } from './routes'

export interface NavItem {
  /** Matn `t.nav[labelKey]` dan olinadi — joriy tilda */
  labelKey: keyof Messages['nav']
  to: string
  /** true — faqat aynan shu yo'lda faol (bosh sahifa) */
  end?: boolean
}

/** Header menyusi (desktop) */
export const MAIN_NAV: NavItem[] = [
  { labelKey: 'events', to: ROUTES.home, end: true },
  { labelKey: 'myCompetitions', to: ROUTES.myCompetitions },
  { labelKey: 'clubs', to: ROUTES.clubs },
  { labelKey: 'news', to: ROUTES.news },
  { labelKey: 'about', to: ROUTES.about },
]

/** Pastki tab bar (mobil) */
export const MOBILE_NAV: (NavItem & { icon: LucideIcon })[] = [
  { labelKey: 'events', to: ROUTES.home, end: true, icon: House },
  { labelKey: 'myStarts', to: ROUTES.myCompetitions, icon: Flag },
  { labelKey: 'clubs', to: ROUTES.clubs, icon: Users },
  { labelKey: 'news', to: ROUTES.news, icon: Newspaper },
  { labelKey: 'profile', to: ROUTES.profile, icon: User },
]

/** Profil ichidagi tablar — mobilda faqat ikonka */
export const PROFILE_NAV: (NavItem & { icon: LucideIcon })[] = [
  { labelKey: 'overview', to: ROUTES.profile, end: true, icon: LayoutGrid },
  { labelKey: 'history', to: ROUTES.myCompetitions, icon: History },
  { labelKey: 'medals', to: ROUTES.medals, icon: Medal },
  { labelKey: 'settings', to: ROUTES.settings, icon: Settings },
]

/** Admin panel menyusi — yangi bo'lim qo'shilganda shu yerga yoziladi */
export const ADMIN_NAV: (NavItem & { icon: LucideIcon })[] = [
  { labelKey: 'adminDashboard', to: ROUTES.admin, end: true, icon: CalendarDays },
]

import { Pencil, Share } from 'lucide-react'
import { NavLink, Outlet } from 'react-router-dom'
import { toast } from 'sonner'
import { useAuth } from '@/modules/auth/context'
import { useCompetitionHistory } from '@/modules/account/queries'
import { usePastCompetitions } from '@/modules/competition/queries'
import { PROFILE_NAV } from '@/shared/config/navigation'
import { ROUTES } from '@/shared/config/routes'
import { useT } from '@/shared/i18n/useT'
import { mediaUrl } from '@/shared/lib/media'
import { cn } from '@/shared/lib/utils'
import { Button } from '@/shared/ui/button'
import { Heading } from '@/shared/ui/typography'
import { AvatarEditor } from './components/AvatarEditor'
import { ProfileStats } from './components/ProfileStats'

/** Profil sarlavhasi (muqova, avatar) + statistika + tablar. Ichki sahifalar <Outlet /> da. */
export default function ProfileLayout() {
  const { user } = useAuth()
  const t = useT()
  const history = useCompetitionHistory(user?.id)
  const past = usePastCompetitions()
  if (!user) return null

  const fullName = [user.first_name, user.last_name].filter(Boolean).join(' ')
  const results = history.data?.data.flatMap((month) => month.results) ?? []
  // Muqova: foydalanuvchining oxirgi musobaqasi rasmi, bo'lmasa — oxirgi o'tgan musobaqa
  const cover = mediaUrl(results.find((result) => result.image)?.image ?? past.data?.find((item) => item.image)?.image)

  const share = async () => {
    const url = window.location.href
    if (navigator.share) {
      // Foydalanuvchi oynani yopsa AbortError — xato emas
      await navigator.share({ title: fullName, url }).catch(() => undefined)
      return
    }
    await navigator.clipboard.writeText(url)
    toast.success(t.profile.linkCopied)
  }

  return (
    <div className="page-container pt-6 pb-24 md:pt-8">
      <section className="overflow-hidden rounded-hero border bg-card">
        <div className="relative h-28 bg-primary md:h-36">
          {cover && <img src={cover} alt="" className="absolute inset-0 size-full object-cover" />}
          {/* Yashil qatlam — rasm qanday bo'lmasin, muqova brend rangida ko'rinadi */}
          <div className="absolute inset-0 bg-primary/55" />
        </div>
        <div className="relative -mt-14 flex flex-wrap items-end gap-6 px-6 pb-7 sm:items-start md:px-8">
          <AvatarEditor user={user} name={fullName} />
          {/* sm+ da ism avatar yonida — muqova ostiga tushishi uchun avatar muqovaga kirgan joydan pastroqdan boshlanadi */}
          {/* Mobilda ism pastga tushadi, ikonka-tugmalar avatar qatorida o'ngda turadi */}
          <div className="flex flex-[1_1_280px] flex-col gap-1.5 pb-1.5 max-sm:order-last sm:pt-17">
            <Heading as="h1" variant="h2" className="min-w-0">
              {fullName || user.phone_number}
            </Heading>
            <div className="flex flex-wrap gap-4 text-[15px] text-muted-foreground">
              {user.country_name && <span>{user.country_name}</span>}
              <span>{t.profile.club(user.club_name)}</span>
            </div>
          </div>
          <div className="flex gap-3 max-sm:ml-auto sm:pt-17">
            <Button asChild variant="outline" size="lg" className="max-sm:size-[52px] max-sm:px-0">
              <NavLink to={ROUTES.settings} aria-label={t.profile.edit} title={t.profile.edit}>
                <Pencil aria-hidden />
                <span className="max-sm:hidden">{t.profile.edit}</span>
              </NavLink>
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="size-[52px]"
              aria-label={t.profile.share}
              title={t.profile.share}
              onClick={() => void share()}
            >
              <Share aria-hidden />
            </Button>
          </div>
        </div>
      </section>

      <ProfileStats userId={user.id} />

      {/* Pastki chiziq inset soya bilan: -mb-px overflow ichida vertikal scroll paydo qilardi */}
      <nav
        aria-label={t.profile.sections}
        className="my-6 flex gap-1 overflow-x-auto shadow-[inset_0_-1px_0_var(--color-border)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {PROFILE_NAV.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            title={t.nav[item.labelKey]}
            className={({ isActive }) =>
              cn(
                'flex min-h-11 items-center justify-center gap-2 border-b-2 px-4 py-3.5 text-[15px] font-medium whitespace-nowrap text-muted-foreground hover:text-foreground max-sm:flex-1',
                isActive ? 'border-primary font-semibold text-secondary-foreground' : 'border-transparent',
              )
            }
          >
            <item.icon className="size-5 sm:size-4" aria-hidden />
            {/* Mobilda faqat ikonka — matn ekran o'quvchi uchun qoladi */}
            <span className="max-sm:sr-only">{t.nav[item.labelKey]}</span>
          </NavLink>
        ))}
      </nav>

      <Outlet />
    </div>
  )
}

import { CalendarDays, Newspaper, Trophy, Users } from 'lucide-react'
import { useFutureCompetitions, usePastCompetitions, usePresentCompetitions } from '@/modules/competition/queries'
import { useNewsList } from '@/modules/news/queries'
import { formatNumber } from '@/shared/lib/format'
import { useDocumentTitle } from '@/shared/lib/useDocumentTitle'
import { useT } from '@/shared/i18n/useT'
import { Card } from '@/shared/ui/card'
import { Heading, Text } from '@/shared/ui/typography'

/**
 * Admin panel boshlang'ich sahifasi. Hozircha mavjud ochiq API'lardan umumiy ko'rsatkichlar.
 * Boshqaruv (CRUD) bo'limlari backendda admin API tayyor bo'lgach `pages/admin/*` ga qo'shiladi.
 */
export default function DashboardPage() {
  const t = useT()
  useDocumentTitle(t.nav.admin)
  const present = usePresentCompetitions()
  const future = useFutureCompetitions()
  const past = usePastCompetitions()
  const news = useNewsList()

  const participants = present.data?.reduce((sum, c) => sum + c.count, 0)
  const cards = [
    { label: t.admin.openRegistration, value: present.data?.length, icon: CalendarDays },
    { label: t.admin.registeredParticipants, value: participants, icon: Users },
    { label: t.admin.upcomingPast, value: future.data && past.data ? `${future.data.length} / ${past.data.length}` : undefined, icon: Trophy },
    { label: t.admin.news, value: news.data?.length, icon: Newspaper },
  ]

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-1">
        <Heading as="h1" variant="h2">
          {t.nav.adminDashboard}
        </Heading>
        <Text tone="muted">{t.admin.description}</Text>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map(({ label, value, icon: Icon }) => (
          <Card key={label} className="flex-row items-center gap-4 p-5">
            <span className="flex size-12 items-center justify-center rounded-xl bg-secondary text-primary">
              <Icon className="size-6" aria-hidden />
            </span>
            <div>
              <div className="text-[28px] leading-tight font-extrabold">
                {value === undefined ? '—' : typeof value === 'number' ? formatNumber(value) : value}
              </div>
              <div className="text-sm text-muted-foreground">{label}</div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}

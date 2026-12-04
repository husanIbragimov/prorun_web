import { CalendarClock, CalendarDays, History, Ticket, type LucideIcon } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CompetitionMiniCard } from '@/modules/competition/components/CompetitionMiniCard'
import { ResultCard } from '@/modules/competition/components/ResultCard'
import {
  useFutureCompetitions,
  useMyActiveCompetitions,
  useMyPastCompetitions,
} from '@/modules/competition/queries'
import { EmptyState } from '@/shared/components/EmptyState'
import { PageHeader } from '@/shared/components/PageHeader'
import { QueryError, SkeletonGrid } from '@/shared/components/QueryState'
import { ROUTES } from '@/shared/config/routes'
import { useDocumentTitle } from '@/shared/lib/useDocumentTitle'
import { useT } from '@/shared/i18n/useT'
import { Button } from '@/shared/ui/button'
import { Heading } from '@/shared/ui/typography'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/shared/ui/tabs'
import { TicketCard } from './TicketCard'

type Tab = 'active' | 'upcoming' | 'past'

const TABS: { value: Tab; icon: LucideIcon }[] = [
  { value: 'active', icon: Ticket },
  { value: 'upcoming', icon: CalendarClock },
  { value: 'past', icon: History },
]

// segment variant klasslari guruh selektori bilan kuchliroq — mobil uchun `!` kerak
const TRIGGER_CLASS = 'max-sm:flex-1! max-sm:gap-1.5! max-sm:px-1.5!'

export default function MyCompetitionsPage() {
  const t = useT()
  const text = t.myCompetitions
  useDocumentTitle(text.title)
  const [tab, setTab] = useState<Tab>('active')
  const active = useMyActiveCompetitions()
  const past = useMyPastCompetitions()
  const upcoming = useFutureCompetitions()

  const emptyAction = (
    <Button asChild>
      <Link to={ROUTES.home}>{t.common.chooseCompetition}</Link>
    </Button>
  )

  return (
    <div className="page-container pb-24">
      <PageHeader title={text.title} description={text.description} />

      <Tabs value={tab} onValueChange={(value) => setTab(value as Tab)} className="gap-6">
        {/* Mobilda ikonka + son: ru/en da matn uchala tabni bir qatorga sig'dirmaydi */}
        <TabsList variant="segment" aria-label={text.status} className="w-full flex-nowrap sm:w-fit">
          {TABS.map(({ value, icon: Icon }) => {
            const count = { active, upcoming, past }[value].data?.length
            return (
              <TabsTrigger key={value} value={value} title={text.tabs[value]} className={TRIGGER_CLASS}>
                <Icon className="size-5 sm:hidden" aria-hidden />
                <span className="max-sm:sr-only">{text.tabs[value]}</span>
                {count !== undefined && <Count value={count} />}
              </TabsTrigger>
            )
          })}
        </TabsList>

        <TabsContent value="active">
          {active.isPending ? (
            <SkeletonGrid count={2} className="h-96" columns="md:grid-cols-2" />
          ) : active.isError ? (
            <QueryError error={active.error} onRetry={() => void active.refetch()} />
          ) : active.data.length === 0 ? (
            <EmptyState icon={CalendarDays} {...text.empty.active} action={emptyAction} />
          ) : (
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {active.data.map((competition) => (
                <TicketCard key={competition.id} competition={competition} />
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="upcoming">
          {upcoming.isPending ? (
            <SkeletonGrid count={4} className="h-60" />
          ) : upcoming.isError ? (
            <QueryError error={upcoming.error} onRetry={() => void upcoming.refetch()} />
          ) : upcoming.data.length === 0 ? (
            <EmptyState icon={CalendarDays} {...text.empty.upcoming} />
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {upcoming.data.map((competition) => (
                <CompetitionMiniCard key={competition.id} competition={competition} />
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="past">
          {past.isPending ? (
            <SkeletonGrid count={2} className="h-56" columns="lg:grid-cols-2" />
          ) : past.isError ? (
            <QueryError error={past.error} onRetry={() => void past.refetch()} />
          ) : past.data.length === 0 ? (
            <EmptyState icon={CalendarDays} {...text.empty.past} action={emptyAction} />
          ) : (
            <div className="grid gap-5 lg:grid-cols-2">
              {past.data.map((competition) => (
                <ResultCard key={competition.id} competition={competition} />
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>

      {tab !== 'upcoming' && upcoming.data && upcoming.data.length > 0 && (
        <section className="mt-14">
          <Heading as="h2" variant="h3" className="mb-4">
            {text.soon}
          </Heading>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {upcoming.data.slice(0, 4).map((competition) => (
              <CompetitionMiniCard key={competition.id} competition={competition} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}

function Count({ value }: { value: number }) {
  return (
    <span className="rounded-full bg-muted px-1.5 py-0.5 text-xs text-foreground sm:px-2 sm:text-[13px] in-data-[state=active]:bg-ink-border in-data-[state=active]:text-white">
      {value}
    </span>
  )
}

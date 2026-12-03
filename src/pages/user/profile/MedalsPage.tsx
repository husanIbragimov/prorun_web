import { Lock } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { useMyPastCompetitions, usePastCompetitions, usePresentCompetitions } from '@/modules/competition/queries'
import { SkeletonGrid } from '@/shared/components/QueryState'
import { ROUTES } from '@/shared/config/routes'
import { formatDate } from '@/shared/lib/format'
import { mediaUrl } from '@/shared/lib/media'
import { useDocumentTitle } from '@/shared/lib/useDocumentTitle'
import { useT } from '@/shared/i18n/useT'
import { cn } from '@/shared/lib/utils'
import { Button } from '@/shared/ui/button'
import { Progress } from '@/shared/ui/progress'
import { Tabs, TabsList, TabsTrigger } from '@/shared/ui/tabs'
import { Heading, Text } from '@/shared/ui/typography'

type MedalKind = 'earned' | 'available' | 'missed'
type Filter = 'all' | MedalKind

interface MedalItem {
  id: number
  title: string
  date: string
  image: string | null
  kind: MedalKind
}

const FILTERS: Filter[] = ['all', 'earned', 'available', 'missed']

/** Medallar kolleksiyasi: qatnashilgan (olingan), ochiq (olish mumkin), o'tgan (o'tkazib yuborilgan) */
export default function MedalsPage() {
  const t = useT()
  useDocumentTitle(t.nav.medals)
  const [filter, setFilter] = useState<Filter>('all')
  const mine = useMyPastCompetitions()
  const present = usePresentCompetitions()
  const past = usePastCompetitions()

  const medals = useMemo<MedalItem[]>(() => {
    const earnedIds = new Set(mine.data?.map((c) => c.id))
    return [
      ...(mine.data ?? []).map((c) => ({ id: c.id, title: c.title ?? '', date: formatDate(c.end_date), image: c.image, kind: 'earned' as const })),
      ...(present.data ?? []).map((c) => ({ id: c.id, title: c.title ?? '', date: c.distance ?? '', image: c.image, kind: 'available' as const })),
      ...(past.data ?? [])
        .filter((c) => !earnedIds.has(c.id))
        .map((c) => ({ id: c.id, title: c.title ?? '', date: formatDate(c.end_date), image: c.image, kind: 'missed' as const })),
    ]
  }, [mine.data, present.data, past.data])

  const earnedCount = medals.filter((m) => m.kind === 'earned').length
  const visible = medals.filter((m) => filter === 'all' || m.kind === filter)
  const isPending = mine.isPending || present.isPending || past.isPending

  return (
    <div className="flex flex-col gap-7">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="flex flex-col gap-2">
          <Heading as="h2" variant="h2">
            {t.nav.medals}
          </Heading>
          <Text tone="muted">{t.medals.description}</Text>
        </div>
        <div className="flex min-w-64 flex-col gap-2 rounded-xl border bg-card px-5 py-4">
          <div className="flex justify-between text-[15px]">
            <span className="font-bold">{t.medals.collection}</span>
            <span className="text-muted-foreground">
              {earnedCount} / {medals.length}
            </span>
          </div>
          <Progress value={medals.length ? (earnedCount / medals.length) * 100 : 0} aria-label={t.medals.collection} className="h-2" />
        </div>
      </div>

      <Tabs value={filter} onValueChange={(value) => setFilter(value as Filter)}>
        <TabsList variant="segment" aria-label={t.medals.filter}>
          {FILTERS.map((value) => (
            <TabsTrigger key={value} value={value}>
              {t.medals.tabs[value]} · {value === 'all' ? medals.length : medals.filter((m) => m.kind === value).length}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      {isPending ? (
        <SkeletonGrid count={8} />
      ) : (
        <div className="grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-[repeat(auto-fill,minmax(220px,1fr))]">
          {visible.map((medal) => (
            <MedalCard key={`${medal.kind}-${medal.id}`} medal={medal} />
          ))}
        </div>
      )}
    </div>
  )
}

const MEDAL_STYLES: Record<MedalKind, { ring: string; ribbon: [string, string]; image: string }> = {
  earned: { ring: 'bg-gold', ribbon: ['bg-brand', 'bg-[#1eb5e5]'], image: '' },
  available: { ring: 'bg-[#e3c77a]', ribbon: ['bg-brand', 'bg-[#1eb5e5]'], image: 'grayscale-[0.6] opacity-75' },
  missed: { ring: 'bg-silver', ribbon: ['bg-silver', 'bg-border'], image: 'grayscale opacity-55' },
}

function MedalCard({ medal }: { medal: MedalItem }) {
  const style = MEDAL_STYLES[medal.kind]
  const t = useT()
  const cta =
    medal.kind === 'available'
      ? { label: t.medals.join, to: ROUTES.competition(medal.id), variant: 'default' as const }
      : { label: t.medals.viewResults, to: ROUTES.results(medal.id), variant: medal.kind === 'earned' ? ('secondary' as const) : ('outline' as const) }

  return (
    <article className="flex flex-col items-center gap-3 rounded-card border bg-card px-4 pt-6 pb-5 text-center">
      <div className="relative h-[168px] w-[132px]" aria-hidden>
        <div className={cn('absolute top-0 left-[34px] h-16 w-7 skew-x-[14deg] rounded-t', style.ribbon[0])} />
        <div className={cn('absolute top-0 right-[34px] h-16 w-7 -skew-x-[14deg] rounded-t', style.ribbon[1])} />
        <div className={cn('absolute top-11 left-1.5 size-[120px] rounded-full p-[7px]', style.ring)}>
          {medal.image ? (
            <img src={mediaUrl(medal.image)} alt="" loading="lazy" className={cn('size-full rounded-full object-cover', style.image)} />
          ) : (
            <div className="size-full rounded-full bg-muted" />
          )}
        </div>
        {medal.kind !== 'earned' && (
          <span className="absolute right-1 bottom-1 flex size-9 items-center justify-center rounded-full border bg-white">
            <Lock className="size-4 text-muted-foreground" />
          </span>
        )}
      </div>
      <h3 className="line-clamp-2 min-h-[42px] text-base leading-snug font-bold">{medal.title}</h3>
      <span className="text-sm text-muted-foreground">{medal.date}</span>
      <Button asChild size="sm" variant={cta.variant} className="w-full">
        <Link to={cta.to}>{cta.label}</Link>
      </Button>
    </article>
  )
}

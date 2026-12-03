import { Users } from 'lucide-react'
import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { PlaceBadge } from '@/modules/competition/components/PlaceBadge'
import { useChoiceParticipants, useCompetition } from '@/modules/competition/queries'
import { EmptyState } from '@/shared/components/EmptyState'
import { PageHeader } from '@/shared/components/PageHeader'
import { PageLoader, QueryError } from '@/shared/components/QueryState'
import { SearchInput } from '@/shared/components/SearchInput'
import { UserAvatar } from '@/shared/components/UserAvatar'
import { ROUTES } from '@/shared/config/routes'
import { useT } from '@/shared/i18n/useT'
import { formatDuration } from '@/shared/lib/format'
import { useDebouncedValue } from '@/shared/lib/useDebouncedValue'
import { cn } from '@/shared/lib/utils'
import { Button } from '@/shared/ui/button'
import { Skeleton } from '@/shared/ui/skeleton'
import { Tabs, TabsList, TabsTrigger } from '@/shared/ui/tabs'
import { Text } from '@/shared/ui/typography'
import { useDocumentTitle } from '@/shared/lib/useDocumentTitle'

/** Musobaqaning to'liq protokoli: masofa bo'yicha tablar va ism/raqam bo'yicha qidiruv */
export default function ResultsPage() {
  const id = Number(useParams().id)
  const competition = useCompetition(id)
  const [choice, setChoice] = useState<string>()
  const [search, setSearch] = useState('')
  const query = useDebouncedValue(search.trim())

  const maps = competition.data?.competition_maps ?? []
  const choiceId = Number(choice ?? maps[0]?.id) || undefined
  const participants = useChoiceParticipants(id, choiceId, query)
  const rows = participants.data?.pages.flatMap((page) => page.results) ?? []
  const total = participants.data?.pages[0]?.count ?? 0
  const t = useT()
  const text = t.results
  useDocumentTitle(competition.data ? text.documentTitle(competition.data.title ?? '') : text.title)

  if (competition.isPending) return <PageLoader />
  if (competition.isError)
    return (
      <div className="page-container py-10">
        <QueryError error={competition.error} onRetry={() => void competition.refetch()} />
      </div>
    )

  return (
    <div className="page-container pb-24">
      <PageHeader
        title={text.title}
        description={competition.data.title}
        breadcrumbs={[
          { label: t.nav.events, to: ROUTES.home },
          { label: competition.data.title ?? t.common.competition, to: ROUTES.competition(id) },
          { label: text.title },
        ]}
      />

      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        {maps.length > 0 && (
          <Tabs value={String(choiceId)} onValueChange={setChoice}>
            <TabsList variant="segment" aria-label={text.distance}>
              {maps.map((map) => (
                <TabsTrigger key={map.id} value={String(map.id)}>
                  {map.title}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        )}
        <SearchInput
          label={text.searchLabel}
          placeholder={text.searchPlaceholder}
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          className="w-full sm:w-[380px]"
        />
      </div>

      {participants.isPending ? (
        <div className="flex flex-col gap-2">
          {Array.from({ length: 8 }, (_, i) => (
            <Skeleton key={i} className="h-16 rounded-xl" />
          ))}
        </div>
      ) : participants.isError ? (
        <QueryError error={participants.error} onRetry={() => void participants.refetch()} />
      ) : rows.length === 0 ? (
        <EmptyState icon={Users} title={text.emptyTitle} description={text.emptyDescription} />
      ) : (
        <div className="flex flex-col gap-4">
          <div className="overflow-hidden rounded-card border bg-card">
            <table className="w-full text-left text-[15px]">
              <thead className="border-b bg-muted text-[13px] text-muted-foreground">
                <tr>
                  <th scope="col" className="w-16 px-4 py-3 font-semibold">{text.place}</th>
                  <th scope="col" className="px-4 py-3 font-semibold">{text.participant}</th>
                  <th scope="col" className="hidden px-4 py-3 font-semibold sm:table-cell">{text.bib}</th>
                  <th scope="col" className="px-4 py-3 text-right font-semibold">{text.time}</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((participant, index) => (
                  <tr key={participant.id} className={cn('border-b last:border-0', participant.is_active && 'bg-secondary')}>
                    <td className="px-4 py-3">
                      <PlaceBadge place={participant.position ?? index + 1} />
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <UserAvatar src={participant.avatar} name={participant.full_name} />
                        <span className="font-semibold">{participant.full_name}</span>
                        {participant.country_info?.flag && (
                          <img
                            src={participant.country_info.flag}
                            alt={participant.country_info.name ?? ''}
                            title={participant.country_info.name ?? undefined}
                            loading="lazy"
                            className="h-3.5 w-5 shrink-0 rounded-[2px] object-cover"
                          />
                        )}
                      </div>
                    </td>
                    <td className="hidden px-4 py-3 text-muted-foreground sm:table-cell">{participant.dorsal || participant.bib || participant.personal_id || '—'}</td>
                    <td className="px-4 py-3 text-right font-semibold tabular-nums">{formatDuration(participant.duration)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Text variant="sm" tone="muted">
              {text.shown(rows.length, total)}
            </Text>
            {participants.hasNextPage && (
              <Button variant="outline" onClick={() => void participants.fetchNextPage()} disabled={participants.isFetchingNextPage}>
                {participants.isFetchingNextPage ? t.common.loadingEllipsis : t.common.showMore}
              </Button>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

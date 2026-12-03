import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ROUTES } from '@/shared/config/routes'
import { useT } from '@/shared/i18n/useT'
import { formatDate, formatDuration } from '@/shared/lib/format'
import { mediaUrl } from '@/shared/lib/media'
import { Heading, Text } from '@/shared/ui/typography'
import type { PastCompetition } from '../types'
import { PlaceBadge } from './PlaceBadge'

/** O'tgan musobaqa: birinchi masofaning top-3 g'oliblari */
export function ResultCard({ competition }: { competition: PastCompetition }) {
  const distance = competition.distances.find((d) => d.participants.all.length > 0) ?? competition.distances[0]
  const podium = distance?.participants.all.slice(0, 3) ?? []
  const t = useT()

  return (
    <article className="flex flex-wrap overflow-hidden rounded-card border bg-card">
      <div className="min-h-[220px] w-full shrink-0 bg-muted sm:w-40">
        {competition.image && <img src={mediaUrl(competition.image)} alt="" loading="lazy" className="size-full object-cover" />}
      </div>
      <div className="flex min-w-0 flex-[1_1_260px] flex-col gap-3.5 p-[22px]">
        <div className="flex flex-col gap-1">
          <Heading as="h3" variant="title" className="text-lg">
            {competition.title}
          </Heading>
          <Text variant="sm" tone="muted">
            {[distance?.title, competition.end_date && t.competition.finished(formatDate(competition.end_date))]
              .filter(Boolean)
              .join(' · ')}
          </Text>
        </div>

        {podium.length > 0 ? (
          <ol className="flex flex-col gap-1.5">
            {podium.map((participant, index) => (
              <li key={participant.id} className="flex items-center gap-3 text-[15px]">
                <PlaceBadge place={participant.position ?? index + 1} />
                <span className="min-w-0 flex-1 truncate font-semibold">{participant.full_name}</span>
                <span className="text-sm text-muted-foreground tabular-nums">{formatDuration(participant.duration)}</span>
              </li>
            ))}
          </ol>
        ) : (
          <Text variant="sm" tone="muted">
            {t.competition.resultsSoon}
          </Text>
        )}

        <Link to={ROUTES.results(competition.id)} className="mt-auto inline-flex items-center gap-1.5 text-[15px] font-semibold">
          {t.competition.fullResults} <ArrowRight className="size-4" aria-hidden />
        </Link>
      </div>
    </article>
  )
}

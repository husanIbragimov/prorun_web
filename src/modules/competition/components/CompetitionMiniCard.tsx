import { Link } from 'react-router-dom'
import { ROUTES } from '@/shared/config/routes'
import { mediaUrl } from '@/shared/lib/media'
import { cn } from '@/shared/lib/utils'
import { Text } from '@/shared/ui/typography'
import type { FutureCompetition } from '../types'

interface CompetitionMiniCardProps {
  competition: FutureCompetition
  /** row — rasm chapda (profil), column — rasm tepada (to'r) */
  layout?: 'row' | 'column'
}

/** Kichik musobaqa kartochkasi: "Siz uchun mos startlar", "Roʻyxat ochiq startlar" */
export function CompetitionMiniCard({ competition, layout = 'column' }: CompetitionMiniCardProps) {
  const isRow = layout === 'row'
  return (
    <Link
      to={ROUTES.competition(competition.id)}
      className={cn(
        'flex overflow-hidden rounded-card border bg-card text-foreground transition-shadow hover:text-foreground hover:shadow-card',
        isRow ? 'flex-row' : 'flex-col',
      )}
    >
      <div className={cn('shrink-0 bg-muted', isRow ? 'w-[120px]' : 'h-[130px]')}>
        {competition.image && <img src={mediaUrl(competition.image)} alt="" loading="lazy" className="size-full object-cover" />}
      </div>
      <div className="flex flex-col gap-1.5 p-4">
        {competition.period && (
          <Text as="span" variant="caption" tone="primary" className="font-bold">
            {competition.period}
          </Text>
        )}
        <span className="line-clamp-2 text-base leading-snug font-bold">{competition.title}</span>
        {competition.last_distance && (
          <Text as="span" variant="sm" tone="muted">
            {competition.last_distance}
          </Text>
        )}
      </div>
    </Link>
  )
}

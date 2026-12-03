import { Link } from 'react-router-dom'
import { ROUTES } from '@/shared/config/routes'
import { useT } from '@/shared/i18n/useT'
import { mediaUrl } from '@/shared/lib/media'
import { Badge } from '@/shared/ui/badge'
import { buttonVariants } from '@/shared/ui/button'
import { Heading, Text } from '@/shared/ui/typography'
import type { PresentCompetition } from '../types'
import { ParticipantsStack } from './ParticipantsStack'

/** Ro'yxati ochiq musobaqa kartochkasi (bosh sahifa to'ri) */
export function CompetitionCard({ competition }: { competition: PresentCompetition }) {
  const t = useT()

  return (
    <Link
      to={ROUTES.competition(competition.id)}
      className="group flex flex-col overflow-hidden rounded-card border bg-card text-foreground transition-shadow hover:text-foreground hover:shadow-card"
    >
      <div className="relative h-40 overflow-hidden bg-muted">
        {competition.image && (
          <img
            src={mediaUrl(competition.image)}
            alt=""
            loading="lazy"
            className="size-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        )}
        {competition.category?.title && (
          <Badge variant="white" className="absolute top-3 left-3">
            {competition.category.title}
          </Badge>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-2.5 p-[18px]">
        <Heading as="h3" variant="title" className="line-clamp-2">
          {competition.title}
        </Heading>
        {competition.distance && (
          <Text variant="sm" tone="muted">
            {competition.distance}
          </Text>
        )}
        <div className="mt-auto flex items-center justify-between gap-3 pt-1">
          <ParticipantsStack avatars={competition.participant_images} />
          <Text variant="caption" tone="muted">
            {t.common.participants(competition.count)}
          </Text>
        </div>
        <span className={buttonVariants({ variant: 'secondary', size: 'sm', className: 'w-full' })}>{t.common.register}</span>
      </div>
    </Link>
  )
}

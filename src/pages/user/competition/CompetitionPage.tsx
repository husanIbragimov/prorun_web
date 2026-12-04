import { Clock } from 'lucide-react'
import { useParams } from 'react-router-dom'
import { useCompetition } from '@/modules/competition/queries'
import { Breadcrumbs } from '@/shared/components/PageHeader'
import { PageLoader, QueryError } from '@/shared/components/QueryState'
import { ROUTES } from '@/shared/config/routes'
import { mediaUrl } from '@/shared/lib/media'
import { useDocumentTitle } from '@/shared/lib/useDocumentTitle'
import { useInView } from '@/shared/lib/useInView'
import { useScrolledTo } from '@/shared/lib/useScrolledTo'
import { useT } from '@/shared/i18n/useT'
import { Badge } from '@/shared/ui/badge'
import { Heading, Text } from '@/shared/ui/typography'
import { CompetitionInfo } from './components/CompetitionInfo'
import { MobileRegisterBar } from './components/MobileRegisterBar'
import { RegistrationCard } from './components/RegistrationCard'
import { ShareStoryButton } from './components/ShareStoryButton'

export default function CompetitionPage() {
  const id = Number(useParams().id)
  const { data: competition, isPending, isError, error, refetch } = useCompetition(id)
  useDocumentTitle(competition?.title)
  const t = useT()
  const registration = useInView<HTMLElement>()
  // Sahifa oxiridagi belgigacha yetilgan boʻlsa — footer koʻrinmoqda, pastki panel uni yopmasligi uchun yashiriladi
  const pageEnd = useScrolledTo<HTMLDivElement>()

  if (isPending) return <PageLoader />
  if (isError)
    return (
      <div className="page-container py-10">
        <QueryError error={error} onRetry={() => void refetch()} />
      </div>
    )

  const isJoined = typeof competition.joined_map_id === 'number'
  const cover = competition.history_images[0]
  const coverUrl = mediaUrl(cover?.image ?? cover?.image_url) ?? mediaUrl(competition.competition_maps[0]?.maps)

  return (
    <div className="pb-24">
      <div className="page-container flex flex-col gap-4 pt-6">
        <Breadcrumbs items={[{ label: t.nav.events, to: ROUTES.home }, { label: competition.title ?? t.common.competition }]} />
        {coverUrl && (
          <div className="relative h-48 overflow-hidden rounded-hero bg-muted sm:h-[420px]">
            <img src={coverUrl} alt={competition.title ?? ''} className="size-full object-cover" />
            <div className="absolute inset-x-4 bottom-4 sm:inset-x-6 sm:bottom-6 flex flex-wrap gap-2.5">
              {competition.distance && (
                <Badge variant="white" size="lg">
                  {competition.distance}
                </Badge>
              )}
              {competition.limit && (
                <Badge variant="solid" size="lg">
                  <Clock aria-hidden />
                  {competition.limit}
                </Badge>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Mobilda roʻyxatdan oʻtish kartochkasi sarlavhadan keyin, desktopda — oʻng ustunda */}
      <div className="page-container grid items-start gap-6 pt-6 lg:grid-cols-[minmax(0,1fr)_minmax(340px,420px)] lg:grid-rows-[auto_1fr] lg:gap-x-8 lg:pt-8">
        <div className="flex flex-col gap-2.5 lg:col-start-1">
          <div className="flex items-start justify-between gap-4">
            <Heading as="h1" variant="h1" className="min-w-0">
              {competition.title}
            </Heading>
            <ShareStoryButton competition={competition} coverUrl={coverUrl} />
          </div>
          {(competition.sub_title || competition.period) && (
            <Text variant="lead">{[competition.period, competition.sub_title].filter(Boolean).join(' · ')}</Text>
          )}
        </div>

        <aside
          ref={registration.ref}
          className="flex scroll-mt-24 flex-col gap-4 lg:sticky lg:top-24 lg:col-start-2 lg:row-span-2 lg:row-start-1"
        >
          <RegistrationCard competition={competition} />
        </aside>

        <div className="flex min-w-0 flex-col gap-6 lg:col-start-1">
          <CompetitionInfo competition={competition} />
        </div>
      </div>
      <div ref={pageEnd.ref} aria-hidden />

      <MobileRegisterBar
        competition={competition}
        hidden={registration.inView || pageEnd.reached || isJoined || competition.competition_maps.length === 0}
        onRegister={() => registration.element?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
      />
    </div>
  )
}

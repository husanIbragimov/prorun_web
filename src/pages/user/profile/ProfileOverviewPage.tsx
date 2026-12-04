import { ArrowRight, Flag } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useCompetitionHistory } from '@/modules/account/queries'
import { shirtSizeLabel } from '@/modules/account/types'
import { useAuth } from '@/modules/auth/context'
import { CompetitionMiniCard } from '@/modules/competition/components/CompetitionMiniCard'
import { PlaceBadge } from '@/modules/competition/components/PlaceBadge'
import { useFutureCompetitions } from '@/modules/competition/queries'
import { EmptyState } from '@/shared/components/EmptyState'
import { ROUTES } from '@/shared/config/routes'
import { formatDate, formatDuration, formatMonthKey } from '@/shared/lib/format'
import { useDocumentTitle } from '@/shared/lib/useDocumentTitle'
import { useT } from '@/shared/i18n/useT'
import { Button } from '@/shared/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/ui/card'
import { Heading } from '@/shared/ui/typography'

export default function ProfileOverviewPage() {
  const t = useT()
  const text = t.profile
  useDocumentTitle(t.nav.profile)
  const { user } = useAuth()
  const history = useCompetitionHistory(user?.id)
  const { data: future = [] } = useFutureCompetitions()
  if (!user) return null

  const info = [
    { label: text.phone, value: user.phone_number },
    { label: text.email, value: user.email },
    { label: t.form.country, value: user.country_name },
    { label: t.form.gender, value: user.gender && user.gender !== 'none' ? t.gender[user.gender] : null },
    { label: t.form.birthday, value: user.birthday ? formatDate(user.birthday) : null },
    { label: t.form.shirtSize, value: user.size && user.size !== 'none' ? shirtSizeLabel(user.size) : null },
  ]
  const missingInfo = !user.birthday || !user.size || user.size === 'none'

  return (
    <div className="flex flex-wrap items-start gap-6">
      <div className="flex min-w-0 flex-[999_1_560px] flex-col gap-6">
        {history.data && history.data.data.length > 0 ? (
          <section className="flex flex-col gap-4">
            <Heading as="h2" variant="h3">
              {text.recentResults}
            </Heading>
            {history.data.data.map((month) => (
              <Card key={month.month} className="gap-3 p-5">
                <span className="text-xs font-bold tracking-[0.06em] text-muted-foreground uppercase">{formatMonthKey(month.month)}</span>
                <ul className="flex flex-col divide-y">
                  {month.results.map((result) => (
                    <li key={result.id} className="flex items-center gap-3 py-3">
                      {result.position ? <PlaceBadge place={result.position} /> : <span className="size-7" />}
                      <div className="min-w-0 flex-1">
                        <div className="truncate font-semibold">{result.title}</div>
                        <div className="text-sm text-muted-foreground">{result.category_name}</div>
                      </div>
                      <span className="font-semibold tabular-nums">{formatDuration(result.duration)}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </section>
        ) : (
          <EmptyState
            icon={Flag}
            title={text.firstStartTitle}
            description={text.firstStartDescription}
            action={
              <Button asChild>
                <Link to={ROUTES.home}>{t.common.chooseCompetition}</Link>
              </Button>
            }
          />
        )}

        {future.length > 0 && (
          <section>
            <div className="mb-3.5 flex items-center justify-between">
              <Heading as="h2" variant="h3" className="text-xl">
                {text.soon}
              </Heading>
              <Link to={ROUTES.myCompetitions} className="inline-flex items-center gap-1.5 text-[15px] font-semibold">
                {t.common.all} <ArrowRight className="size-4" aria-hidden />
              </Link>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {future.slice(0, 2).map((competition) => (
                <CompetitionMiniCard key={competition.id} competition={competition} layout="row" />
              ))}
            </div>
          </section>
        )}
      </div>

      <aside className="flex w-full flex-[1_1_320px] flex-col gap-4 lg:max-w-[400px]">
        <Card className="gap-3.5 py-6">
          <CardHeader className="flex items-center justify-between px-6">
            <CardTitle>{text.personal}</CardTitle>
            <Link to={ROUTES.settings} className="text-sm font-semibold">
              {t.common.edit}
            </Link>
          </CardHeader>
          <CardContent className="flex flex-col gap-1">
            {info.map((item) => (
              <div key={item.label} className="flex justify-between gap-3 py-1 text-[15px]">
                <span className="text-muted-foreground">{item.label}</span>
                <span className={item.value ? 'text-right font-semibold' : 'font-semibold text-warning'}>{item.value ?? t.common.notSet}</span>
              </div>
            ))}
            {missingInfo && (
              <p className="mt-2 rounded-lg bg-warning-soft px-3.5 py-3 text-sm leading-normal text-warning-soft-foreground">
                {text.missingInfo}
              </p>
            )}
          </CardContent>
        </Card>

        {!user.sport_club && (
          <Card className="gap-3 px-6">
            <CardTitle>{text.clubTitle}</CardTitle>
            <p className="text-[15px] leading-normal text-muted-foreground">
              {text.clubText}
            </p>
            <Button asChild variant="secondary">
              <Link to={ROUTES.clubs}>{text.viewClubs}</Link>
            </Button>
          </Card>
        )}
      </aside>
    </div>
  )
}

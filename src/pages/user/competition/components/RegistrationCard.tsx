import { CircleCheck, Package } from 'lucide-react'
import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { useAuth } from '@/modules/auth/context'
import { useJoinCompetition } from '@/modules/competition/queries'
import type { CompetitionDetail } from '@/modules/competition/types'
import { ROUTES } from '@/shared/config/routes'
import { useT } from '@/shared/i18n/useT'
import { formatMoney } from '@/shared/lib/format'
import { cn } from '@/shared/lib/utils'
import { Button } from '@/shared/ui/button'
import { Card } from '@/shared/ui/card'
import { Progress } from '@/shared/ui/progress'

/** O'ng ustundagi narx, masofa tanlash va "Roʻyxatdan oʻtish" kartochkasi */
export function RegistrationCard({ competition }: { competition: CompetitionDetail }) {
  const { status } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const join = useJoinCompetition(competition.id)
  const t = useT()
  const text = t.competition.registration
  const maps = competition.competition_maps
  const [choiceId, setChoiceId] = useState(maps[0]?.id)
  const selected = maps.find((map) => map.id === choiceId)

  const isJoined = typeof competition.joined_map_id === 'number'
  const capacity = competition.members ?? 0
  const isFull = capacity > 0 && competition.free_joiners_count <= 0

  const handleJoin = () => {
    if (status !== 'authenticated') {
      navigate(`${ROUTES.login}?next=${encodeURIComponent(location.pathname)}`)
      return
    }
    if (!choiceId) return
    join.mutate(choiceId, {
      onSuccess: () => toast.success(text.successTitle, { description: text.successDescription }),
      onError: (error) => toast.error(error.message),
    })
  }

  return (
    <Card className="gap-[18px] p-6 shadow-card">
      {competition.amount != null && (
        <div className="flex items-baseline justify-between gap-3">
          <span className="text-[15px] text-muted-foreground">{text.price}</span>
          <span className="text-[26px] font-extrabold whitespace-nowrap">{formatMoney(competition.amount)}</span>
        </div>
      )}

      {maps.length > 0 && !isJoined && (
        <fieldset className="flex flex-col gap-2">
          <legend className="mb-2 text-[15px] font-bold">{text.chooseDistance}</legend>
          {maps.map((map) => {
            const active = map.id === choiceId
            return (
              <button
                key={map.id}
                type="button"
                aria-pressed={active}
                onClick={() => setChoiceId(map.id)}
                className={cn(
                  'flex min-h-[52px] items-center justify-between rounded-lg px-4 text-left text-[15px] font-bold transition-colors',
                  active ? 'border-2 border-primary bg-secondary' : 'border border-input bg-card hover:bg-muted',
                )}
              >
                {map.title}
                {active && <CircleCheck className="size-5 text-primary" aria-hidden />}
              </button>
            )
          })}
        </fieldset>
      )}

      {capacity > 0 && (
        <div className="flex flex-col gap-1.5">
          <Progress value={(competition.joiners_count / capacity) * 100} aria-label={text.occupied} className="h-2" />
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>{t.common.participants(competition.joiners_count)}</span>
            <span className={cn('font-bold', competition.free_joiners_count < 50 && 'text-destructive')}>
              {isFull ? text.full : text.spotsLeft(competition.free_joiners_count)}
            </span>
          </div>
        </div>
      )}

      {isJoined ? (
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2.5 rounded-lg bg-secondary px-4 py-3 font-semibold text-secondary-foreground">
            <CircleCheck className="size-5" aria-hidden /> {text.joined}
          </div>
          <Button asChild size="lg" variant="outline">
            <Link to={ROUTES.myCompetitions}>{text.viewTicket}</Link>
          </Button>
        </div>
      ) : (
        <Button size="xl" onClick={handleJoin} disabled={isFull || maps.length === 0 || join.isPending}>
          {join.isPending ? t.common.sending : `${t.common.register}${selected?.title ? ` — ${selected.title}` : ''}`}
        </Button>
      )}

      <p className="text-[13px] leading-normal text-muted-foreground">
        {text.disclaimer}
      </p>

      {competition.where_is_ticket && (
        <a href={competition.where_is_ticket} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-[15px] font-semibold">
          <Package className="size-4 shrink-0" aria-hidden />
          {text.wherePack}
        </a>
      )}
    </Card>
  )
}

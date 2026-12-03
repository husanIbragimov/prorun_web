import { ArrowRight } from 'lucide-react'
import type { CompetitionDetail } from '@/modules/competition/types'
import { useT } from '@/shared/i18n/useT'
import { formatMoney } from '@/shared/lib/format'
import { cn } from '@/shared/lib/utils'
import { Button } from '@/shared/ui/button'

interface MobileRegisterBarProps {
  competition: CompetitionDetail
  hidden: boolean
  onRegister: () => void
}

/** Mobilda pastda doim turadigan "Roʻyxatdan oʻtish" paneli — bosilganda roʻyxatdan oʻtish kartochkasiga olib boradi */
export function MobileRegisterBar({ competition, hidden, onRegister }: MobileRegisterBarProps) {
  const t = useT()
  const text = t.competition.registration
  const capacity = competition.members ?? 0
  const isFull = capacity > 0 && competition.free_joiners_count <= 0

  return (
    <div
      aria-hidden={hidden}
      className={cn(
        'fixed inset-x-0 bottom-[calc(4rem+env(safe-area-inset-bottom))] z-30 border-t bg-card shadow-float transition-transform duration-200 lg:hidden',
        hidden && 'pointer-events-none translate-y-[calc(100%+4rem)]',
      )}
    >
      <div className="page-container flex items-center gap-3 py-3">
        <div className="flex min-w-0 flex-1 flex-col">
          {competition.amount != null && (
            <>
              <span className="text-[13px] text-muted-foreground">{text.price}</span>
              <span className="truncate text-lg font-extrabold">{formatMoney(competition.amount)}</span>
            </>
          )}
          {competition.amount == null && capacity > 0 && (
            <span className={cn('text-sm font-bold', isFull ? 'text-destructive' : 'text-muted-foreground')}>
              {isFull ? text.full : text.spotsLeft(competition.free_joiners_count)}
            </span>
          )}
        </div>
        <Button size="lg" className="shrink-0" onClick={onRegister} disabled={isFull} tabIndex={hidden ? -1 : undefined}>
          {isFull ? text.full : t.common.register}
          {!isFull && <ArrowRight aria-hidden />}
        </Button>
      </div>
    </div>
  )
}

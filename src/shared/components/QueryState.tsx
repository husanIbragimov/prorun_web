import { CircleAlert } from 'lucide-react'
import { cn } from '@/shared/lib/utils'
import { Button } from '@/shared/ui/button'
import { Skeleton } from '@/shared/ui/skeleton'
import { useT } from '@/shared/i18n/useT'
import { EmptyState } from './EmptyState'

/** So'rov xatoligi: xabar + "Qayta urinish" */
export function QueryError({ error, onRetry }: { error: unknown; onRetry?: () => void }) {
  const t = useT()

  return (
    <EmptyState
      icon={CircleAlert}
      title={t.common.loadError}
      description={error instanceof Error ? error.message : t.common.checkConnection}
      action={
        onRetry && (
          <Button variant="outline" onClick={onRetry}>
            {t.common.retry}
          </Button>
        )
      }
    />
  )
}

/** Kartochkalar to'ri yuklanayotganda */
export function SkeletonGrid({ count = 4, className = 'h-80', columns = 'sm:grid-cols-2 lg:grid-cols-4' }: { count?: number; className?: string; columns?: string }) {
  const t = useT()

  return (
    <div className={cn('grid gap-5', columns)} aria-busy="true" aria-label={t.common.loading}>
      {Array.from({ length: count }, (_, i) => (
        <Skeleton key={i} className={cn('rounded-card', className)} />
      ))}
    </div>
  )
}

/** Butun sahifa yuklanayotganda */
export function PageLoader() {
  const t = useT()

  return (
    <div className="page-container flex flex-col gap-6 py-10" aria-busy="true" aria-label={t.common.loading}>
      <Skeleton className="h-10 w-2/3 max-w-xl" />
      <Skeleton className="h-5 w-1/2 max-w-md" />
      <Skeleton className="h-80 rounded-card" />
    </div>
  )
}

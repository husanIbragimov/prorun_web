import { ArrowRight, Trophy } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ResultCard } from '@/modules/competition/components/ResultCard'
import { usePastCompetitions } from '@/modules/competition/queries'
import { EmptyState } from '@/shared/components/EmptyState'
import { QueryError, SkeletonGrid } from '@/shared/components/QueryState'
import { SectionHeader } from '@/shared/components/SectionHeader'
import { ROUTES } from '@/shared/config/routes'
import { useT } from '@/shared/i18n/useT'
import { Button } from '@/shared/ui/button'

const PAGE_SIZE = 4

export function ResultsSection() {
  const past = usePastCompetitions()
  const t = useT()

  return (
    <section id="natijalar" className="page-container scroll-mt-24">
      <SectionHeader
        title={t.home.results.title}
        description={t.home.results.description}
        action={
          <Button variant="outline" size="sm" asChild>
            <Link to={ROUTES.resultsList}>
              {t.common.viewAll} <ArrowRight aria-hidden />
            </Link>
          </Button>
        }
      />

      {past.isPending ? (
        <SkeletonGrid count={2} className="h-56" columns="lg:grid-cols-2" />
      ) : past.isError ? (
        <QueryError error={past.error} onRetry={() => void past.refetch()} />
      ) : past.data.length === 0 ? (
        <EmptyState icon={Trophy} title={t.home.results.emptyTitle} />
      ) : (
        <div className="grid gap-5 lg:grid-cols-2">
          {past.data.slice(0, PAGE_SIZE).map((competition) => (
            <ResultCard key={competition.id} competition={competition} />
          ))}
        </div>
      )}
    </section>
  )
}

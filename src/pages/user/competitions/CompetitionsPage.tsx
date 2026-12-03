import { CalendarDays } from 'lucide-react'
import { useState } from 'react'
import { CompetitionCard } from '@/modules/competition/components/CompetitionCard'
import { useCategories, usePresentCompetitions } from '@/modules/competition/queries'
import { LatestNews } from '@/modules/news/components/LatestNews'
import { EmptyState } from '@/shared/components/EmptyState'
import { FilterChip } from '@/shared/components/FilterChip'
import { PageHeader } from '@/shared/components/PageHeader'
import { QueryError, SkeletonGrid } from '@/shared/components/QueryState'
import { useDocumentTitle } from '@/shared/lib/useDocumentTitle'
import { useT } from '@/shared/i18n/useT'

export default function CompetitionsPage() {
  const t = useT()
  useDocumentTitle(t.competitions.title)
  const [categoryId, setCategoryId] = useState<number>()
  const { data: categories = [] } = useCategories()
  const competitions = usePresentCompetitions({ category_id: categoryId })

  return (
    <div className="page-container pb-24">
      <PageHeader title={t.competitions.title} description={t.competitions.description} />

      {categories.length > 0 && (
        <div className="mb-6 flex flex-wrap items-center gap-2">
          <FilterChip active={categoryId === undefined} onClick={() => setCategoryId(undefined)}>
            {t.common.all}
          </FilterChip>
          {categories.map((category) => (
            <FilterChip key={category.id} active={categoryId === category.id} onClick={() => setCategoryId(category.id)}>
              {category.title}
            </FilterChip>
          ))}
        </div>
      )}

      {competitions.isPending ? (
        <SkeletonGrid count={8} />
      ) : competitions.isError ? (
        <QueryError error={competitions.error} onRetry={() => void competitions.refetch()} />
      ) : competitions.data.length === 0 ? (
        <EmptyState icon={CalendarDays} title={t.home.current.emptyTitle} description={t.home.current.emptyDescription} />
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {competitions.data.map((competition) => (
            <CompetitionCard key={competition.id} competition={competition} />
          ))}
        </div>
      )}

      <LatestNews className="mt-[72px] max-md:mt-12" />
    </div>
  )
}

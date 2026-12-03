import { Trophy } from 'lucide-react'
import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ResultCard } from '@/modules/competition/components/ResultCard'
import { usePastCompetitions } from '@/modules/competition/queries'
import { EmptyState } from '@/shared/components/EmptyState'
import { PageHeader } from '@/shared/components/PageHeader'
import { Pagination } from '@/shared/components/Pagination'
import { QueryError, SkeletonGrid } from '@/shared/components/QueryState'
import { SearchInput } from '@/shared/components/SearchInput'
import { ROUTES } from '@/shared/config/routes'
import { useDebouncedValue } from '@/shared/lib/useDebouncedValue'
import { useDocumentTitle } from '@/shared/lib/useDocumentTitle'
import { useT } from '@/shared/i18n/useT'

const PAGE_SIZE = 10

export default function ResultsListPage() {
  const t = useT()
  useDocumentTitle(t.resultsList.title)
  // Qidiruv va sahifa URL'da — havolani ulashish va "Orqaga" tugmasi bilan holat saqlanadi
  const [params, setParams] = useSearchParams()
  const [search, setSearch] = useState(params.get('q') ?? '')
  const title = useDebouncedValue(search.trim())
  const past = usePastCompetitions({ title: title || undefined })

  const items = past.data ?? []
  const totalPages = Math.max(1, Math.ceil(items.length / PAGE_SIZE))
  const page = Math.min(Math.max(1, Number(params.get('page')) || 1), totalPages)
  const pageItems = items.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  const updateParams = (next: { q?: string; page?: number }) => {
    const query = new URLSearchParams()
    const q = next.q ?? search
    if (q.trim()) query.set('q', q.trim())
    if (next.page && next.page > 1) query.set('page', String(next.page))
    setParams(query, { replace: next.q !== undefined })
  }

  const goToPage = (nextPage: number) => {
    updateParams({ page: nextPage })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="page-container pb-24">
      <PageHeader
        title={t.resultsList.title}
        description={t.home.results.description}
        breadcrumbs={[{ label: t.nav.events, to: ROUTES.home }, { label: t.resultsList.title }]}
        actions={
          <SearchInput
            label={t.home.results.searchLabel}
            placeholder={t.home.results.searchPlaceholder}
            value={search}
            onChange={(event) => {
              setSearch(event.target.value)
              updateParams({ q: event.target.value })
            }}
            className="w-full sm:w-[420px]"
          />
        }
      />

      {past.isPending ? (
        <SkeletonGrid count={4} className="h-56" columns="lg:grid-cols-2" />
      ) : past.isError ? (
        <QueryError error={past.error} onRetry={() => void past.refetch()} />
      ) : items.length === 0 ? (
        <EmptyState icon={Trophy} title={t.home.results.emptyTitle} description={t.common.tryAnotherName} />
      ) : (
        <div className="flex flex-col gap-8">
          <div className="grid gap-5 lg:grid-cols-2">
            {pageItems.map((competition) => (
              <ResultCard key={competition.id} competition={competition} />
            ))}
          </div>
          <Pagination page={page} totalPages={totalPages} onPageChange={goToPage} />
        </div>
      )}
    </div>
  )
}

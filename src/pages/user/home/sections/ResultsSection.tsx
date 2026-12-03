import { ArrowRight, Trophy } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ResultCard } from '@/modules/competition/components/ResultCard'
import { usePastCompetitions } from '@/modules/competition/queries'
import { EmptyState } from '@/shared/components/EmptyState'
import { QueryError, SkeletonGrid } from '@/shared/components/QueryState'
import { SearchInput } from '@/shared/components/SearchInput'
import { SectionHeader } from '@/shared/components/SectionHeader'
import { ROUTES } from '@/shared/config/routes'
import { useDebouncedValue } from '@/shared/lib/useDebouncedValue'
import { useT } from '@/shared/i18n/useT'
import { Button } from '@/shared/ui/button'

const PAGE_SIZE = 4

export function ResultsSection() {
  const [search, setSearch] = useState('')
  const title = useDebouncedValue(search.trim())
  const past = usePastCompetitions({ title: title || undefined })
  const t = useT()

  return (
    <section id="natijalar" className="page-container scroll-mt-24">
      <SectionHeader
        title={t.home.results.title}
        description={t.home.results.description}
        action={
          <SearchInput
            label={t.home.results.searchLabel}
            placeholder={t.home.results.searchPlaceholder}
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            className="w-full sm:w-[420px]"
          />
        }
      />

      {past.isPending ? (
        <SkeletonGrid count={2} className="h-56" columns="lg:grid-cols-2" />
      ) : past.isError ? (
        <QueryError error={past.error} onRetry={() => void past.refetch()} />
      ) : past.data.length === 0 ? (
        <EmptyState icon={Trophy} title={t.home.results.emptyTitle} description={t.common.tryAnotherName} />
      ) : (
        <>
          <div className="grid gap-5 lg:grid-cols-2">
            {past.data.slice(0, PAGE_SIZE).map((competition) => (
              <ResultCard key={competition.id} competition={competition} />
            ))}
          </div>
          {past.data.length > PAGE_SIZE && (
            <div className="mt-8 flex justify-center">
              <Button variant="outline" asChild className="w-full sm:w-auto">
                {/* Qidiruv matni ham olib o'tiladi — to'liq sahifada shu natijalardan davom etadi */}
                <Link to={title ? `${ROUTES.resultsList}?${new URLSearchParams({ q: title })}` : ROUTES.resultsList}>
                  {t.common.showMore} <ArrowRight aria-hidden />
                </Link>
              </Button>
            </div>
          )}
        </>
      )}
    </section>
  )
}

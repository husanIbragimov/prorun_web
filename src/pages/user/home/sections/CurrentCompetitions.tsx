import { ArrowRight, CalendarDays } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CompetitionCard } from '@/modules/competition/components/CompetitionCard'
import { useCategories, usePresentCompetitions } from '@/modules/competition/queries'
import { EmptyState } from '@/shared/components/EmptyState'
import { FilterChip } from '@/shared/components/FilterChip'
import { QueryError, SkeletonGrid } from '@/shared/components/QueryState'
import { SectionHeader } from '@/shared/components/SectionHeader'
import { ROUTES } from '@/shared/config/routes'
import { useT } from '@/shared/i18n/useT'
import { useAutoScroll } from '@/shared/lib/useAutoScroll'
import { Button } from '@/shared/ui/button'

const SLIDE = 'grid w-[85%] shrink-0 snap-start sm:w-[calc((100%-1.25rem)/2)] lg:w-[calc((100%-3.75rem)/4)]'

export function CurrentCompetitions() {
  const t = useT()
  const [categoryId, setCategoryId] = useState<number>()
  const { data: categories = [] } = useCategories()
  const competitions = usePresentCompetitions({ category_id: categoryId })
  const items = competitions.data ?? []
  // Ro'yxat yuklangach yoki filtr o'zgargach scroll elementi qayta chiziladi — hook qaytadan ulanadi
  const scroller = useAutoScroll<HTMLDivElement>({ count: items.length, resetKey: competitions.data })

  return (
    <section id="tadbirlar" className="page-container scroll-mt-24">
      <SectionHeader
        title={t.home.current.title}
        description={t.home.current.description}
        action={
          categories.length > 0 && (
            <>
              <FilterChip active={categoryId === undefined} onClick={() => setCategoryId(undefined)}>
                {t.common.all}
              </FilterChip>
              {categories.map((category) => (
                <FilterChip key={category.id} active={categoryId === category.id} onClick={() => setCategoryId(category.id)}>
                  {category.title}
                </FilterChip>
              ))}
            </>
          )
        }
      />

      {competitions.isPending ? (
        <SkeletonGrid count={4} />
      ) : competitions.isError ? (
        <QueryError error={competitions.error} onRetry={() => void competitions.refetch()} />
      ) : competitions.data.length === 0 ? (
        <EmptyState
          icon={CalendarDays}
          title={t.home.current.emptyTitle}
          description={t.home.current.emptyDescription}
        />
      ) : (
        <>
          {/* Ekranda 4 ta (planshetda 2, mobilda 1+) kartochka, qolgani cheksiz aylanadi; nusxalar faqat ko'rinish uchun (inert) */}
          <div
            ref={scroller.ref}
            className="-mb-3 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {items.map((competition) => (
              <div key={competition.id} className={SLIDE}>
                <CompetitionCard competition={competition} />
              </div>
            ))}
            {scroller.loop &&
              items.map((competition) => (
                <div key={`clone-${competition.id}`} className={SLIDE} aria-hidden inert>
                  <CompetitionCard competition={competition} />
                </div>
              ))}
          </div>

          <div className="mt-6 flex justify-center">
            <Button variant="outline" asChild className="w-full sm:w-auto">
              <Link to={ROUTES.competitions}>
                {t.home.current.viewAll} <ArrowRight aria-hidden />
              </Link>
            </Button>
          </div>
        </>
      )}
    </section>
  )
}

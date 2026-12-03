import { Gift, Newspaper } from 'lucide-react'
import { Link, useSearchParams } from 'react-router-dom'
import { NewsCard } from '@/modules/news/components/NewsCard'
import { isPromo, useNewsList } from '@/modules/news/queries'
import { newsTagVariant } from '@/modules/news/tag'
import { EmptyState } from '@/shared/components/EmptyState'
import { PageHeader } from '@/shared/components/PageHeader'
import { Pagination } from '@/shared/components/Pagination'
import { QueryError, SkeletonGrid } from '@/shared/components/QueryState'
import { EXTERNAL_LINKS, ROUTES } from '@/shared/config/routes'
import { formatDate } from '@/shared/lib/format'
import { htmlToText } from '@/shared/lib/html'
import { mediaUrl } from '@/shared/lib/media'
import { useDocumentTitle } from '@/shared/lib/useDocumentTitle'
import { useT } from '@/shared/i18n/useT'
import { Badge } from '@/shared/ui/badge'
import { Button } from '@/shared/ui/button'
import { Tabs, TabsList, TabsTrigger } from '@/shared/ui/tabs'

type Tab = 'news' | 'promo'
const PAGE_SIZE = 6

export default function NewsPage() {
  const t = useT()
  useDocumentTitle(t.nav.news)
  // Tab va sahifa URL'da — havolani ulashish va "Orqaga" tugmasi bilan holat saqlanadi
  const [params, setParams] = useSearchParams()
  const tab: Tab = params.get('tab') === 'promo' ? 'promo' : 'news'
  const news = useNewsList()

  const items = (news.data ?? []).filter((item) => (tab === 'promo') === isPromo(item.category?.title))
  // Katta (featured) kartochka faqat 1-sahifada, sahifalash qolganlari bo'yicha
  const [featured, ...rest] = items
  const totalPages = Math.max(1, Math.ceil(rest.length / PAGE_SIZE))
  const page = Math.min(Math.max(1, Number(params.get('page')) || 1), totalPages)
  const pageItems = rest.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  const updateParams = (next: { tab: Tab; page: number }) => {
    const query = new URLSearchParams()
    if (next.tab === 'promo') query.set('tab', 'promo')
    if (next.page > 1) query.set('page', String(next.page))
    setParams(query)
  }

  const goToPage = (nextPage: number) => {
    updateParams({ tab, page: nextPage })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="page-container pb-24">
      <PageHeader
        title={t.news.title}
        description={t.news.description}
        actions={
          <Tabs
            value={tab}
            onValueChange={(value) => updateParams({ tab: value as Tab, page: 1 })}
          >
            <TabsList variant="segment" aria-label={t.news.type}>
              <TabsTrigger value="news">{t.news.tabNews}</TabsTrigger>
              <TabsTrigger value="promo">{t.news.tabPromo}</TabsTrigger>
            </TabsList>
          </Tabs>
        }
      />

      {news.isPending ? (
        <SkeletonGrid count={6} className="h-[120px] sm:h-80" columns="sm:grid-cols-2 lg:grid-cols-3" />
      ) : news.isError ? (
        <QueryError error={news.error} onRetry={() => void news.refetch()} />
      ) : !featured ? (
        tab === 'promo' ? (
          <EmptyState
            icon={Gift}
            title={t.news.promoEmptyTitle}
            description={t.news.promoEmptyDescription}
            action={
              <Button asChild>
                <a href={EXTERNAL_LINKS.telegram} target="_blank" rel="noreferrer">
                  {t.news.subscribe}
                </a>
              </Button>
            }
          />
        ) : (
          <EmptyState icon={Newspaper} title={t.news.emptyTitle} description={t.news.emptyDescription} />
        )
      ) : (
        <>
          {page === 1 && (
            <Link
              to={ROUTES.newsDetail(featured.id)}
              className="mb-4 flex flex-wrap overflow-hidden rounded-3xl border sm:mb-6 bg-card text-foreground hover:text-foreground hover:shadow-card"
            >
              <div className="aspect-video flex-[1.3_1_480px] bg-muted sm:aspect-auto sm:min-h-64 md:min-h-[340px]">
                {featured.image && <img src={mediaUrl(featured.image)} alt="" className="size-full object-cover" />}
              </div>
              <div className="flex flex-[1_1_380px] flex-col justify-center gap-2.5 p-5 sm:gap-3.5 sm:p-9">
                <div className="flex items-center gap-2.5">
                  {featured.category?.title && <Badge variant={newsTagVariant(featured.category.title)}>{featured.category.title}</Badge>}
                  <span className="text-sm text-muted-foreground">{formatDate(featured.created_at)}</span>
                </div>
                <h2 className="text-[clamp(24px,2.6vw,30px)] leading-tight font-extrabold tracking-tight">{featured.title}</h2>
                {featured.description && <p className="line-clamp-2 text-base sm:line-clamp-3 leading-relaxed text-muted-foreground">{htmlToText(featured.description)}</p>}
                <span className="text-[15px] font-bold text-primary">{t.news.read}</span>
              </div>
            </Link>
          )}

          <div className="grid gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
            {pageItems.map((item) => (
              <NewsCard key={item.id} news={item} withLead />
            ))}
          </div>

          <div className="mt-8">
            <Pagination page={page} totalPages={totalPages} onPageChange={goToPage} />
          </div>
        </>
      )}
    </div>
  )
}

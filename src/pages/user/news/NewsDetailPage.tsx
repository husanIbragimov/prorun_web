import { Link2 } from 'lucide-react'
import { SiTelegram } from 'react-icons/si'
import { useParams } from 'react-router-dom'
import { toast } from 'sonner'
import { NewsCard } from '@/modules/news/components/NewsCard'
import { useNews, useNewsList } from '@/modules/news/queries'
import { newsTagVariant } from '@/modules/news/tag'
import { Logo } from '@/shared/components/Logo'
import { Breadcrumbs } from '@/shared/components/PageHeader'
import { PageLoader, QueryError } from '@/shared/components/QueryState'
import { RichText } from '@/shared/components/RichText'
import { ROUTES } from '@/shared/config/routes'
import { formatDate } from '@/shared/lib/format'
import { mediaUrl } from '@/shared/lib/media'
import { useDocumentTitle } from '@/shared/lib/useDocumentTitle'
import { useT } from '@/shared/i18n/useT'
import { Badge } from '@/shared/ui/badge'
import { Button } from '@/shared/ui/button'
import { Heading } from '@/shared/ui/typography'

export default function NewsDetailPage() {
  const id = Number(useParams().id)
  const { data: news, isPending, isError, error, refetch } = useNews(id)
  const { data: all = [] } = useNewsList()
  const t = useT()
  useDocumentTitle(news?.title)

  if (isPending) return <PageLoader />
  if (isError)
    return (
      <div className="page-container py-10">
        <QueryError error={error} onRetry={() => void refetch()} />
      </div>
    )

  const more = all.filter((item) => item.id !== news.id).slice(0, 3)
  const shareUrl = window.location.href

  return (
    <div className="pb-24">
      <article className="mx-auto max-w-[800px] px-4 pt-6 md:px-8 md:pt-10">
        <Breadcrumbs items={[{ label: t.nav.news, to: ROUTES.news }, { label: news.category?.title ?? t.news.fallbackCategory }]} />
        <div className="mt-4 mb-3 flex flex-wrap items-center gap-2.5 md:mt-5 md:mb-4">
          {news.category?.title && <Badge variant={newsTagVariant(news.category.title)}>{news.category.title}</Badge>}
          <span className="text-sm text-muted-foreground">{formatDate(news.created_at)}</span>
        </div>
        <Heading as="h1" variant="h1">
          {news.title}
        </Heading>
      </article>

      {news.image && (
        <div className="mx-auto mt-5 max-w-[1120px] px-4 md:mt-7 md:px-8">
          <img src={mediaUrl(news.image)} alt="" className="aspect-video max-h-[520px] w-full rounded-card object-cover md:aspect-auto md:rounded-3xl" />
        </div>
      )}

      <article className="mx-auto max-w-[800px] px-4 pt-6 md:px-8 md:pt-9">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b pb-5 md:mb-7 md:pb-6">
          <div className="flex items-center gap-3">
            <span className="flex size-11 items-center justify-center rounded-full border bg-card">
              <Logo className="h-4" />
            </span>
            <div>
              <div className="text-[15px] font-bold">ProRun</div>
              <div className="text-sm text-muted-foreground">{t.news.organizer}</div>
            </div>
          </div>
          <div className="flex gap-2">
            <Button asChild variant="outline" size="icon" aria-label={t.news.shareTelegram}>
              <a href={`https://t.me/share/url?url=${encodeURIComponent(shareUrl)}`} target="_blank" rel="noreferrer">
                <SiTelegram />
              </a>
            </Button>
            <Button
              variant="outline"
              size="icon"
              aria-label={t.news.copyLink}
              onClick={() => {
                void navigator.clipboard.writeText(shareUrl).then(() => toast.success(t.news.linkCopied))
              }}
            >
              <Link2 />
            </Button>
          </div>
        </div>

        <RichText content={news.description} className="text-base leading-[1.7] break-words text-body md:text-lg md:leading-[1.75]" />
      </article>

      {more.length > 0 && (
        <section className="page-container pt-12 md:pt-[72px]">
          <Heading as="h2" variant="h3" className="mb-5 text-[26px]">
            {t.news.more}
          </Heading>
          <div className="grid gap-3 sm:gap-5 md:grid-cols-3">
            {more.map((item) => (
              <NewsCard key={item.id} news={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}

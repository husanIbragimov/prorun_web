import { Newspaper } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ROUTES } from '@/shared/config/routes'
import { formatDate } from '@/shared/lib/format'
import { htmlToText } from '@/shared/lib/html'
import { mediaUrl } from '@/shared/lib/media'
import { Badge } from '@/shared/ui/badge'
import { newsTagVariant } from '../tag'
import type { News } from '../types'

/**
 * Yangilik kartochkasi. `withLead` — qisqa matn bilan (yangiliklar sahifasi).
 * Mobilda (< sm) ixcham qator: chapda kichik rasm — roʻyxat uzun scroll boʻlib ketmasligi uchun.
 */
export function NewsCard({ news, withLead }: { news: News; withLead?: boolean }) {
  return (
    <Link
      to={ROUTES.newsDetail(news.id)}
      className="flex gap-3 overflow-hidden rounded-card border bg-card p-3 text-foreground transition-shadow hover:text-foreground hover:shadow-card sm:flex-col sm:gap-0 sm:p-0"
    >
      <div className="size-24 shrink-0 overflow-hidden rounded-xl bg-muted sm:h-[190px] sm:w-auto sm:rounded-none">
        {news.image ? (
          <img src={mediaUrl(news.image)} alt="" loading="lazy" className="size-full object-cover" />
        ) : (
          <span className="flex size-full items-center justify-center text-subtle">
            <Newspaper className="size-7 sm:size-10" aria-hidden />
          </span>
        )}
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-1.5 sm:gap-2.5 sm:p-5">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
          {news.category?.title && (
            <Badge size="sm" variant={newsTagVariant(news.category.title)}>
              {news.category.title}
            </Badge>
          )}
          <span className="text-[13px] text-muted-foreground">{formatDate(news.created_at)}</span>
        </div>
        <span className="line-clamp-3 text-base leading-snug font-bold break-words sm:text-lg">{news.title}</span>
        {withLead && news.description && (
          <span className="line-clamp-2 text-[15px] leading-normal text-muted-foreground max-sm:hidden">{htmlToText(news.description)}</span>
        )}
      </div>
    </Link>
  )
}

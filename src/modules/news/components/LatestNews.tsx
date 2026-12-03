import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ROUTES } from '@/shared/config/routes'
import { SkeletonGrid } from '@/shared/components/QueryState'
import { SectionHeader } from '@/shared/components/SectionHeader'
import { useT } from '@/shared/i18n/useT'
import { useNewsList } from '../queries'
import { NewsCard } from './NewsCard'

/** Oxirgi 2 ta yangilik bloki (bosh sahifa, musobaqalar sahifasi) */
export function LatestNews({ className }: { className?: string }) {
  const { data: news = [], isPending } = useNewsList()
  const t = useT()

  // Yangilik bo'lmasa bo'limni umuman ko'rsatmaymiz — bo'sh blok qoldirmaslik uchun
  if (!isPending && news.length === 0) return null

  return (
    <section className={className}>
      <SectionHeader
        title={t.home.news.title}
        description={t.home.news.description}
        action={
          <Link to={ROUTES.news} className="inline-flex items-center gap-1.5 font-semibold">
            {t.common.all} <ArrowRight className="size-4" aria-hidden />
          </Link>
        }
      />
      {isPending ? (
        <SkeletonGrid count={2} columns="md:grid-cols-2" />
      ) : (
        <div className="grid gap-3 sm:gap-5 md:grid-cols-2">
          {news.slice(0, 2).map((item) => (
            <NewsCard key={item.id} news={item} />
          ))}
        </div>
      )}
    </section>
  )
}

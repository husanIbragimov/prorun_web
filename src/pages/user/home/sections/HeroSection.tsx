import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { usePresentCompetitions } from '@/modules/competition/queries'
import { ROUTES } from '@/shared/config/routes'
import { useT } from '@/shared/i18n/useT'
import { mediaUrl } from '@/shared/lib/media'
import { cn } from '@/shared/lib/utils'
import { Badge } from '@/shared/ui/badge'
import { Button } from '@/shared/ui/button'
import { Skeleton } from '@/shared/ui/skeleton'
import { Heading, headingVariants, Text } from '@/shared/ui/typography'

const heroButtonClass =
  'flex-auto px-2 text-[13px] min-[380px]:px-3 min-[380px]:text-sm sm:flex-none sm:px-6 sm:text-base'

export function HeroSection() {
  const { data: competitions = [], isPending } = usePresentCompetitions()
  const featured = competitions[0]
  const t = useT()
  const hero = t.home.hero

  const stats = [
    { value: isPending ? '—' : String(competitions.length), label: hero.statOpen },
    { value: '2017', label: hero.statSince },
    { value: '600\u00a0m–42\u00a0km', label: hero.statDistances },
  ]

  return (
    <section className="page-container pt-6 md:pt-8">
      <div className="flex flex-wrap overflow-hidden rounded-hero border bg-card">
        <div className="flex min-w-0 flex-[1_1_460px] flex-col justify-center gap-6 p-5 min-[380px]:p-6 sm:p-10 lg:p-14">
          {featured && <Badge size="lg">{hero.badge}</Badge>}
          <Heading as="h1" variant="display">
            {hero.title}{' '}
            {/* Ikkinchi qism — kichikroq va yashil: asosiy soʻz ("Yugurish") koʻzga birinchi tashlanadi */}
            <span className={cn(headingVariants({ variant: 'h2' }), 'mt-2 block text-[clamp(26.4px,3.3vw,35.2px)] text-primary sm:mt-3')}>{hero.titleAccent}</span>
          </Heading>
          <Text variant="lead" className="max-w-[500px]">
            {hero.lead}
          </Text>
          {/* Mobilda ikkala tugma va ularning matni bitta qatorda — tarjimalar 320px ga sigʻadigan qisqa boʻlishi kerak */}
          <div className="flex gap-2 min-[380px]:gap-3 sm:flex-wrap">
            <Button asChild size="lg" className={heroButtonClass}>
              <a href="#tadbirlar">{hero.chooseEvent}</a>
            </Button>
            <Button asChild size="lg" variant="outline" className={heroButtonClass}>
              <a href="#natijalar">{hero.findResult}</a>
            </Button>
          </div>
          {/* Uchala koʻrsatkich doim bitta qatorda; oxirgi ustun (masofalar) qolgan joyni oladi */}
          <dl className="grid grid-cols-[auto_auto_1fr] divide-x border-t pt-5 sm:flex sm:pt-6">
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse gap-0.5 px-2.5 first:pl-0 last:pr-0 min-[380px]:px-4 sm:px-6">
                <dt className="text-xs leading-snug text-muted-foreground sm:text-sm sm:whitespace-nowrap">{stat.label}</dt>
                <dd className="text-base leading-tight font-extrabold whitespace-nowrap min-[380px]:text-xl sm:text-[28px]">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative min-h-[320px] flex-[1_1_520px] bg-muted md:min-h-[460px]">
          {isPending ? (
            <Skeleton className="absolute inset-0 rounded-none" />
          ) : (
            featured && (
              <>
                {featured.image && (
                  <img src={mediaUrl(featured.image)} alt={featured.title ?? ''} className="absolute inset-0 size-full object-cover" />
                )}
                <Link
                  to={ROUTES.competition(featured.id)}
                  className="absolute inset-x-4 bottom-4 flex items-center gap-4 rounded-[18px] bg-white px-5 py-[18px] text-foreground shadow-float hover:text-foreground sm:inset-x-6 sm:bottom-6"
                >
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-[17px] font-bold">{featured.title}</div>
                    <div className="text-sm text-muted-foreground">
                      {[featured.distance, t.common.participants(featured.count)].filter(Boolean).join(' · ')}
                    </div>
                  </div>
                  <span className="hidden items-center gap-1.5 text-[15px] font-bold whitespace-nowrap text-primary sm:flex">
                    {t.common.register} <ArrowRight className="size-4" aria-hidden />
                  </span>
                </Link>
              </>
            )
          )}
        </div>
      </div>
    </section>
  )
}

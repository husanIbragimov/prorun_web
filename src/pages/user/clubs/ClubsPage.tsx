import { Users } from 'lucide-react'
import { useState } from 'react'
import { SiStrava } from 'react-icons/si'
import { Link } from 'react-router-dom'
import { useSportClubs } from '@/modules/account/queries'
import { useAuth } from '@/modules/auth/context'
import { EmptyState } from '@/shared/components/EmptyState'
import { Logo } from '@/shared/components/Logo'
import { PageHeader } from '@/shared/components/PageHeader'
import { QueryError, SkeletonGrid } from '@/shared/components/QueryState'
import { SearchInput } from '@/shared/components/SearchInput'
import { UserAvatar } from '@/shared/components/UserAvatar'
import { EXTERNAL_LINKS, ROUTES } from '@/shared/config/routes'
import { useDocumentTitle } from '@/shared/lib/useDocumentTitle'
import { useT } from '@/shared/i18n/useT'
import { Badge } from '@/shared/ui/badge'
import { Button } from '@/shared/ui/button'
import { Heading, Text } from '@/shared/ui/typography'

const PAGE_SIZE = 30

/** Nomida birorta harf yoki raqam boʻlmagan yozuvlar ("?", "-", boʻsh) — roʻyxatda koʻrsatilmaydi */
const HAS_NAME = /[\p{L}\p{N}]/u

export default function ClubsPage() {
  const t = useT()
  useDocumentTitle(t.nav.clubs)
  const [search, setSearch] = useState('')
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)
  const { user } = useAuth()
  const clubs = useSportClubs()

  const query = search.trim().toLowerCase()
  const filtered = (clubs.data ?? [])
    .filter((club) => HAS_NAME.test(club.name ?? '') && (club.name ?? '').toLowerCase().includes(query))
    // Foydalanuvchining oʻz klubi — birinchi
    .sort((a, b) => Number(b.id === user?.sport_club) - Number(a.id === user?.sport_club))
  const visible = filtered.slice(0, visibleCount)

  return (
    <div className="page-container pb-24">
      <PageHeader title={t.clubs.title} description={t.clubs.description} />

      <section className="mb-7 flex flex-wrap overflow-hidden rounded-3xl border bg-card">
        <div className="flex min-h-32 flex-[1_1_420px] items-center justify-center bg-primary p-6 sm:min-h-56 sm:p-10">
          <Logo variant="white" className="h-12 sm:h-20" />
        </div>
        <div className="flex flex-[1_1_420px] flex-col justify-center gap-3.5 p-5 sm:p-9">
          <Badge>{t.clubs.official}</Badge>
          <Heading as="h2" variant="h2">
            ProRun Running Club
          </Heading>
          <Text tone="muted">{t.clubs.officialText}</Text>
          <Button asChild className="w-full sm:w-auto sm:self-start">
            <a href={EXTERNAL_LINKS.strava} target="_blank" rel="noreferrer">
              <SiStrava aria-hidden /> {t.clubs.joinStrava}
            </a>
          </Button>
        </div>
      </section>

      <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
        <Heading as="h2" variant="h3">
          {t.clubs.all}
        </Heading>
        <SearchInput
          label={t.clubs.searchLabel}
          placeholder={t.clubs.searchPlaceholder}
          value={search}
          onChange={(event) => {
            setSearch(event.target.value)
            setVisibleCount(PAGE_SIZE)
          }}
          className="w-full sm:w-[380px]"
        />
      </div>

      {clubs.isPending ? (
        <SkeletonGrid count={6} className="h-[70px] sm:h-[86px]" columns="sm:grid-cols-2 lg:grid-cols-3" />
      ) : clubs.isError ? (
        <QueryError error={clubs.error} onRetry={() => void clubs.refetch()} />
      ) : filtered.length === 0 ? (
        <EmptyState icon={Users} title={t.clubs.emptyTitle} description={t.common.tryAnotherName} />
      ) : (
        <>
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
            {visible.map((club) => {
              const isMember = user?.sport_club === club.id
              return (
                <li key={club.id} className="flex min-w-0 items-center gap-3 rounded-card border bg-card p-3 sm:p-4">
                  <UserAvatar src={club.flag} name={club.name} className="size-11 shrink-0 rounded-xl sm:size-[52px]" />
                  <Heading as="h3" variant="title" className="line-clamp-2 min-w-0 flex-1 break-words">
                    {club.name}
                  </Heading>
                  {isMember ? (
                    <Badge className="shrink-0">{t.clubs.member}</Badge>
                  ) : (
                    <Button asChild variant="secondary" size="sm" className="shrink-0">
                      <Link to={user ? ROUTES.settings : ROUTES.login}>{t.clubs.join}</Link>
                    </Button>
                  )}
                </li>
              )
            })}
          </ul>
          {visibleCount < filtered.length && (
            <Button variant="outline" className="mx-auto mt-6 flex w-full sm:w-auto" onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}>
              {t.common.showMore}
            </Button>
          )}
        </>
      )}
    </div>
  )
}

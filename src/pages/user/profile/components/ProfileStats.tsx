import { useCompetitionHistory } from '@/modules/account/queries'
import { useT } from '@/shared/i18n/useT'
import { formatNumber, parseDistanceKm } from '@/shared/lib/format'

interface ProfileStatsProps {
  userId: number
}

/** Profil statistikasi: bitta qatorda 4 ta ko'rsatkich, yorliq qiymat ustida. */
export function ProfileStats({ userId }: ProfileStatsProps) {
  const t = useT()
  const history = useCompetitionHistory(userId)

  const results = history.data?.data.flatMap((month) => month.results) ?? []
  const totalKm = results.reduce((sum, result) => sum + parseDistanceKm(result.category_name), 0)
  const podiums = results.filter((result) => result.position !== null && result.position <= 3).length

  const stats = [
    { label: t.profile.stats.competitions, value: formatNumber(history.data?.count ?? 0) },
    { label: t.profile.stats.medals, value: formatNumber(results.length) },
    { label: t.profile.stats.distance, value: formatNumber(Math.round(totalKm)), unit: 'km' },
    { label: t.profile.stats.podiums, value: formatNumber(podiums) },
  ]

  return (
    <dl className="mt-4 grid grid-cols-4 rounded-card border bg-card">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="flex min-w-0 flex-col justify-between gap-1 border-r px-2 py-4 text-center last:border-r-0 sm:px-6 sm:py-5 sm:text-left md:px-8"
        >
          <dt className="text-[11px] leading-tight text-muted-foreground sm:text-sm">{stat.label}</dt>
          <dd className="text-lg font-extrabold whitespace-nowrap sm:text-[28px]">
            {stat.value}
            {stat.unit && <span className="ml-0.5 text-xs font-bold sm:ml-1 sm:text-lg">{stat.unit}</span>}
          </dd>
        </div>
      ))}
    </dl>
  )
}

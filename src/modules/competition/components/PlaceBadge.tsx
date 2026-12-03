import { cn } from '@/shared/lib/utils'

const PLACE_COLORS: Record<number, string> = {
  1: 'bg-gold',
  2: 'bg-silver',
  3: 'bg-bronze',
}

/** Natijadagi o'rin: 1–3 medal rangida, qolganlari kulrang */
export function PlaceBadge({ place, className }: { place: number; className?: string }) {
  return (
    <span
      className={cn(
        'flex size-7 shrink-0 items-center justify-center rounded-full text-[13px] font-extrabold',
        PLACE_COLORS[place] ?? 'bg-muted',
        className,
      )}
    >
      {place}
    </span>
  )
}

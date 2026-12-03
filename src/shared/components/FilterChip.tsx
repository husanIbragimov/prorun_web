import type { ComponentProps } from 'react'
import { cn } from '@/shared/lib/utils'

/** Filtr uchun dumaloq tugma: "Barchasi", "Yugurish". Faol holatda — to'q. */
export function FilterChip({ active, className, ...props }: ComponentProps<'button'> & { active?: boolean }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      className={cn(
        'h-11 rounded-full border px-[18px] text-[15px] font-medium transition-colors',
        active ? 'border-ink bg-ink font-semibold text-white' : 'border-input bg-card text-foreground hover:bg-muted',
        className,
      )}
      {...props}
    />
  )
}

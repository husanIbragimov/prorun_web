import { Search } from 'lucide-react'
import type { ComponentProps } from 'react'
import { cn } from '@/shared/lib/utils'

/** Ikonkali qidiruv maydoni (52px) */
export function SearchInput({ label, className, ...props }: Omit<ComponentProps<'input'>, 'type'> & { label: string }) {
  return (
    <label
      className={cn(
        'flex h-[52px] min-w-0 items-center gap-2.5 rounded-lg border border-input bg-card px-4 transition-shadow focus-within:border-ring focus-within:ring-[3px] focus-within:ring-ring/20',
        className,
      )}
    >
      <Search className="size-5 shrink-0 text-subtle" aria-hidden />
      <input
        type="search"
        aria-label={label}
        className="min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-subtle"
        {...props}
      />
    </label>
  )
}

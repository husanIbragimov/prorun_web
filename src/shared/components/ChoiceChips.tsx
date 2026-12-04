import { useId } from 'react'
import { cn } from '@/shared/lib/utils'

interface ChoiceChipsProps {
  legend: string
  name: string
  options: { value: string; label: string }[]
  defaultValue?: string
  required?: boolean
  error?: string
  /** Panjara ustunlari: `grid-cols-2`, `grid-cols-4` */
  className?: string
}

/**
 * Kam variantli tanlov (jins, futbolka oʻlchami) uchun radio-chiplar — Select'dan tezroq:
 * bitta bosish, hamma variant koʻrinib turadi. Ichida haqiqiy `<input type="radio">`, FormData bilan ishlaydi.
 */
export function ChoiceChips({ legend, name, options, defaultValue, required, error, className }: ChoiceChipsProps) {
  const errorId = useId()

  return (
    <fieldset className="flex min-w-0 flex-col gap-1.5" aria-describedby={error ? errorId : undefined}>
      <legend className="mb-1.5 text-sm font-semibold">{legend}</legend>
      <div className={cn('grid gap-2', className)}>
        {options.map((option) => (
          <label
            key={option.value}
            className={cn(
              'relative flex h-11 min-w-0 cursor-pointer items-center justify-center rounded-lg border border-input bg-card px-1.5 text-sm font-medium sm:text-[15px] transition-colors select-none hover:bg-muted',
              'has-checked:border-ink has-checked:bg-ink has-checked:font-semibold has-checked:text-on-ink',
              'has-focus-visible:ring-[3px] has-focus-visible:ring-ring/50',
              error && 'border-destructive',
            )}
          >
            <input
              type="radio"
              name={name}
              value={option.value}
              defaultChecked={option.value === defaultValue}
              required={required}
              aria-invalid={Boolean(error)}
              className="sr-only"
            />
            <span className="truncate">{option.label}</span>
          </label>
        ))}
      </div>
      {error && (
        <span id={errorId} role="alert" className="text-[13px] text-destructive">
          {error}
        </span>
      )}
    </fieldset>
  )
}

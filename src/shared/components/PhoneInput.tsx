import type { ComponentProps, FormEvent } from 'react'
import { useT } from '@/shared/i18n/useT'
import { formatUzPhone } from '@/shared/lib/phone'
import { cn } from '@/shared/lib/utils'
import { Input } from '@/shared/ui/input'

/**
 * O'zbekiston raqami: "+998" doimiy, foydalanuvchi faqat 9 raqam kiritadi ("90 123 45 67").
 * Qiymat FormData orqali o'qiladi — `normalizePhone()` uni "+998901234567" ga aylantiradi.
 */
export function PhoneInput({ className, ...props }: Omit<ComponentProps<'input'>, 'type' | 'onInput'>) {
  const t = useT()
  const handleInput = (event: FormEvent<HTMLInputElement>) => {
    const input = event.currentTarget
    input.value = formatUzPhone(input.value)
  }

  return (
    <div className="relative">
      <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-base text-muted-foreground" aria-hidden>
        +998
      </span>
      <Input
        type="tel"
        inputMode="numeric"
        autoComplete="tel-national"
        placeholder="90 123 45 67"
        pattern="\d{2} \d{3} \d{2} \d{2}"
        title={t.form.phoneTitle}
        maxLength={12}
        {...props}
        onInput={handleInput}
        className={cn('pl-[60px] tabular-nums', className)}
      />
    </div>
  )
}

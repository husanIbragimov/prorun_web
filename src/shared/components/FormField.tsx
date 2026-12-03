import { useId, type ReactNode } from 'react'
import { cn } from '@/shared/lib/utils'
import { Label } from '@/shared/ui/label'

interface FormFieldProps {
  label: string
  error?: string
  hint?: ReactNode
  className?: string
  /** Boshqaruv elementiga `id`, `aria-invalid`, `aria-describedby` ni uzatish uchun */
  children: (props: { id: string; 'aria-invalid': boolean; 'aria-describedby'?: string }) => ReactNode
}

/** Label + boshqaruv elementi + xatolik/izoh. Ichiga shadcn Input/Select/Textarea qo'yiladi. */
export function FormField({ label, error, hint, className, children }: FormFieldProps) {
  const id = useId()
  const messageId = `${id}-message`
  const message = error ?? hint

  return (
    <div className={cn('flex min-w-0 flex-col gap-1.5', className)}>
      <Label htmlFor={id} className="text-sm font-semibold">
        {label}
      </Label>
      {children({ id, 'aria-invalid': Boolean(error), 'aria-describedby': message ? messageId : undefined })}
      {message && (
        <span id={messageId} role={error ? 'alert' : undefined} className={cn('text-[13px]', error ? 'text-destructive' : 'text-muted-foreground')}>
          {message}
        </span>
      )}
    </div>
  )
}

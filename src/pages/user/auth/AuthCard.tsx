import type { ReactNode } from 'react'
import { Heading, Text } from '@/shared/ui/typography'

/** Login/Register/Verify sahifalari uchun umumiy markaziy kartochka */
export function AuthCard({ title, description, children, footer }: { title: string; description?: ReactNode; children: ReactNode; footer?: ReactNode }) {
  return (
    <div className="page-container flex justify-center py-6 md:py-10">
      <div className="flex w-full max-w-[480px] flex-col gap-5 rounded-3xl border bg-card p-5 shadow-card sm:gap-6 sm:p-8">
        <div className="flex flex-col gap-2">
          <Heading as="h1" variant="h2">
            {title}
          </Heading>
          {description && <Text tone="muted">{description}</Text>}
        </div>
        {children}
        {footer && <div className="border-t pt-5 text-center text-[15px] text-muted-foreground">{footer}</div>}
      </div>
    </div>
  )
}

export function FormError({ message }: { message?: string }) {
  if (!message) return null
  return (
    <p role="alert" className="rounded-lg bg-danger-soft px-4 py-3 text-sm text-danger-soft-foreground">
      {message}
    </p>
  )
}

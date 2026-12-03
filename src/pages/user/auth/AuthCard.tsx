import type { ReactNode } from 'react'
import { Heading, Text } from '@/shared/ui/typography'

/** Login/Register/Verify sahifalari uchun umumiy markaziy kartochka */
export function AuthCard({ title, description, children, footer }: { title: string; description?: ReactNode; children: ReactNode; footer?: ReactNode }) {
  return (
    <div className="page-container flex justify-center py-10 md:py-16">
      <div className="flex w-full max-w-[480px] flex-col gap-6 rounded-3xl border bg-card p-6 shadow-card sm:p-9">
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

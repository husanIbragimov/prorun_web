import type { LucideIcon } from 'lucide-react'
import { Flag } from 'lucide-react'
import type { ReactNode } from 'react'
import { cn } from '@/shared/lib/utils'
import { Heading, Text } from '@/shared/ui/typography'

interface EmptyStateProps {
  icon?: LucideIcon
  title: string
  description?: ReactNode
  action?: ReactNode
  className?: string
}

/** Bo'sh holat: yashil doiradagi ikonka, sarlavha, izoh va harakat */
export function EmptyState({ icon: Icon = Flag, title, description, action, className }: EmptyStateProps) {
  return (
    <section
      className={cn(
        'flex flex-col items-center gap-3 rounded-card border bg-card px-6 py-12 text-center',
        className,
      )}
    >
      <span className="flex size-[68px] items-center justify-center rounded-full bg-secondary text-primary">
        <Icon className="size-[30px]" aria-hidden />
      </span>
      <Heading as="h2" variant="h3">
        {title}
      </Heading>
      {description && (
        <Text tone="muted" className="max-w-md">
          {description}
        </Text>
      )}
      {action && <div className="mt-2">{action}</div>}
    </section>
  )
}

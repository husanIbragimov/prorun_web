import type { ReactNode } from 'react'
import { Heading, Text } from '@/shared/ui/typography'

interface SectionHeaderProps {
  title: ReactNode
  description?: ReactNode
  /** O'ng tomon: "Barchasi →", filtrlar, qidiruv */
  action?: ReactNode
  size?: 'h2' | 'h3'
}

export function SectionHeader({ title, description, action, size = 'h2' }: SectionHeaderProps) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-x-5 gap-y-4">
      <div className="flex flex-col gap-1.5">
        <Heading as="h2" variant={size}>
          {title}
        </Heading>
        {description && <Text tone="muted">{description}</Text>}
      </div>
      {action && <div className="flex flex-wrap items-center gap-2">{action}</div>}
    </div>
  )
}

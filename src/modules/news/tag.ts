import type { VariantProps } from 'class-variance-authority'
import type { badgeVariants } from '@/shared/ui/badge'

type BadgeVariant = VariantProps<typeof badgeVariants>['variant']

const TAG_VARIANTS: BadgeVariant[] = ['default', 'info', 'orange', 'purple']

/** Kategoriya nomiga qarab barqaror badge rangi */
export function newsTagVariant(title: string | null | undefined): BadgeVariant {
  if (!title) return 'default'
  const hash = [...title].reduce((sum, char) => sum + char.charCodeAt(0), 0)
  return TAG_VARIANTS[hash % TAG_VARIANTS.length]
}

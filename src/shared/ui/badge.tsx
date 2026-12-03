import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { Slot } from 'radix-ui'
import { cn } from '@/shared/lib/utils'

/** Holat, kategoriya va teglar uchun dumaloq belgi */
const badgeVariants = cva(
  'inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full font-bold whitespace-nowrap [&>svg]:size-3.5',
  {
    variants: {
      variant: {
        default: 'bg-secondary text-secondary-foreground',
        solid: 'bg-primary text-primary-foreground',
        neutral: 'bg-muted text-foreground',
        white: 'bg-white text-foreground',
        info: 'bg-info-soft text-info-soft-foreground',
        orange: 'bg-orange-soft text-orange-soft-foreground',
        purple: 'bg-purple-soft text-purple-soft-foreground',
        danger: 'bg-danger-soft text-danger-soft-foreground',
      },
      size: {
        sm: 'px-2.5 py-1 text-xs',
        default: 'px-3 py-1.5 text-[13px]',
        lg: 'px-3.5 py-2 text-sm',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
)

function Badge({
  className,
  variant = 'default',
  size = 'default',
  asChild = false,
  ...props
}: React.ComponentProps<'span'> & VariantProps<typeof badgeVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : 'span'

  return (
    <Comp
      data-slot="badge"
      data-variant={variant}
      className={cn(badgeVariants({ variant, size }), className)}
      {...props}
    />
  )
}

export { Badge, badgeVariants }

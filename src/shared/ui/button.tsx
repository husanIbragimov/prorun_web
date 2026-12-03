import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { Slot } from 'radix-ui'
import { cn } from '@/shared/lib/utils'

/**
 * ProRun tugmalari. Barcha o'lchamlar kamida 44px teginish maydoniga ega.
 * Havola sifatida: <Button asChild><Link to="...">...</Link></Button>
 */
const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-2 rounded-lg font-bold whitespace-nowrap transition-colors outline-none focus-visible:ring-[3px] focus-visible:ring-ring/40 disabled:pointer-events-none disabled:opacity-55 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-[18px]",
  {
    variants: {
      variant: {
        /** Asosiy harakat: "Roʻyxatdan oʻtish" */
        default: 'bg-primary text-primary-foreground hover:bg-primary-hover hover:text-primary-foreground',
        /** Yashil fon: kartochkadagi ikkinchi darajali harakat */
        secondary: 'bg-secondary text-secondary-foreground hover:bg-[#d4efdf]',
        /** Oq fon, kulrang chegara: "Batafsil", "Profilni tahrirlash" */
        outline: 'border border-input bg-card font-semibold text-foreground hover:bg-muted',
        /** Yashil banner ustida */
        white: 'bg-white text-secondary-foreground hover:bg-secondary',
        /** Yashil/to'q banner ustida, shaffof */
        'outline-light': 'border-[1.5px] border-white text-white hover:bg-white/10',
        dark: 'bg-ink text-white hover:bg-body',
        ghost: 'font-semibold text-primary hover:bg-secondary',
        destructive: 'bg-destructive text-white hover:bg-destructive/90',
        link: 'h-auto px-0 font-semibold text-primary hover:text-primary-hover',
      },
      size: {
        sm: 'h-11 px-4 text-sm',
        default: 'h-[46px] px-5 text-[15px]',
        lg: 'h-[52px] px-6 text-base',
        xl: 'h-14 px-7 text-[17px]',
        icon: 'size-11',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
)

function Button({
  className,
  variant = 'default',
  size = 'default',
  asChild = false,
  ...props
}: React.ComponentProps<'button'> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot.Root : 'button'

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }

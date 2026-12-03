import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/shared/lib/utils'

/**
 * Sarlavhalar shkalasi — butun saytda shrift o'lchami/qalinligi faqat shu yerdan olinadi.
 * Tegni (`as`) semantikaga qarab, ko'rinishni (`variant`) dizaynga qarab tanlang.
 */
const headingVariants = cva('text-foreground', {
  variants: {
    variant: {
      /** Bosh sahifa hero: 38–60px / 800 */
      display: 'text-[clamp(38px,5vw,60px)] leading-[1.04] font-extrabold tracking-[-0.035em]',
      /** Sahifa sarlavhasi (H1): 30–44px / 800 */
      h1: 'text-[clamp(30px,4vw,44px)] leading-[1.1] font-extrabold tracking-[-0.025em]',
      /** Bo'lim sarlavhasi (H2): 24–32px / 800 */
      h2: 'text-[clamp(24px,3vw,32px)] leading-tight font-extrabold tracking-[-0.025em]',
      /** Kartochka ichidagi bo'lim: 22px / 800 */
      h3: 'text-[22px] leading-snug font-extrabold',
      /** Kartochka sarlavhasi: 17px / 700 */
      title: 'text-[17px] leading-snug font-bold',
    },
  },
  defaultVariants: { variant: 'h2' },
})

type HeadingTag = 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span'

function Heading({
  as: Tag = 'h2',
  variant,
  className,
  ...props
}: React.HTMLAttributes<HTMLHeadingElement> & VariantProps<typeof headingVariants> & { as?: HeadingTag }) {
  return <Tag className={cn(headingVariants({ variant }), className)} {...props} />
}

const textVariants = cva('', {
  variants: {
    variant: {
      /** Sarlavha ostidagi kirish matni: 16–18px */
      lead: 'text-[clamp(16px,1.6vw,18px)] leading-relaxed text-muted-foreground',
      body: 'text-base leading-relaxed',
      sm: 'text-sm',
      caption: 'text-[13px]',
      /** Katta harfli kichik yorliq */
      overline: 'text-xs font-bold tracking-[0.06em] uppercase',
    },
    tone: {
      default: '',
      muted: 'text-muted-foreground',
      body: 'text-body',
      primary: 'text-secondary-foreground',
    },
  },
  defaultVariants: { variant: 'body', tone: 'default' },
})

function Text({
  as: Tag = 'p',
  variant,
  tone,
  className,
  ...props
}: React.HTMLAttributes<HTMLElement> & VariantProps<typeof textVariants> & { as?: 'p' | 'span' | 'div' }) {
  return <Tag className={cn(textVariants({ variant, tone }), className)} {...props} />
}

export { Heading, headingVariants, Text, textVariants }

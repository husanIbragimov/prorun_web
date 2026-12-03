import { cn } from '@/shared/lib/utils'
import { LOGO_PATH } from './logo-path'

interface LogoProps {
  /** brand — oq fonda, white — to'q fonda (footer) */
  variant?: 'brand' | 'white'
  className?: string
}

/** prorun.uz saytidagi SVG logotip. O'lcham `className` orqali: `h-10 w-auto` */
export function Logo({ variant = 'brand', className }: LogoProps) {
  return (
    <svg
      viewBox="0 0 96 39.777"
      role="img"
      aria-label="ProRun"
      className={cn('h-10 w-auto shrink-0', variant === 'brand' ? 'text-brand' : 'text-white', className)}
    >
      <path fill="currentColor" transform="translate(512.883 208.397)" d={LOGO_PATH} />
    </svg>
  )
}

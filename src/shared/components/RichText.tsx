import { useMemo } from 'react'
import { isHtml, sanitizeHtml } from '@/shared/lib/html'
import { cn } from '@/shared/lib/utils'

interface RichTextProps {
  /** Backenddan kelgan HTML yoki oddiy matn */
  content: string | null | undefined
  className?: string
}

/** Tozalangan HTML'ni sayt tipografiyasida ko'rsatadi; oddiy matnda qator ko'chishlari saqlanadi */
export function RichText({ content, className }: RichTextProps) {
  const html = useMemo(() => (content && isHtml(content) ? sanitizeHtml(content) : null), [content])

  if (!content) return null
  if (html === null) return <div className={cn('leading-relaxed whitespace-pre-line', className)}>{content}</div>

  return (
    <div
      className={cn(
        'flex flex-col gap-3 leading-relaxed break-words',
        '[&_a]:font-semibold [&_a]:text-primary [&_a]:underline [&_a]:underline-offset-2',
        '[&_b]:font-bold [&_strong]:font-bold [&_h2]:text-xl [&_h2]:font-extrabold [&_h3]:text-lg [&_h3]:font-bold',
        '[&_ol]:list-decimal [&_ol]:pl-6 [&_ul]:list-disc [&_ul]:pl-6 [&_li]:mt-1',
        '[&_img]:h-auto [&_img]:max-w-full [&_img]:rounded-xl',
        '[&_blockquote]:border-l-2 [&_blockquote]:border-primary [&_blockquote]:pl-4',
        '[&_table]:w-full [&_td]:border [&_td]:px-3 [&_td]:py-2 [&_th]:border [&_th]:px-3 [&_th]:py-2',
        '[&_p:empty]:hidden',
        className,
      )}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  )
}

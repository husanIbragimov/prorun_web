import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useT } from '@/shared/i18n/useT'
import { paginationRange } from '@/shared/lib/pagination'
import { Button } from '@/shared/ui/button'

interface PaginationProps {
  page: number
  totalPages: number
  onPageChange: (page: number) => void
}

/** Sahifa raqamlari + oldingi/keyingi. Bitta sahifa bo'lsa hech narsa chizilmaydi */
export function Pagination({ page, totalPages, onPageChange }: PaginationProps) {
  const t = useT()
  if (totalPages <= 1) return null

  return (
    <nav aria-label={t.common.pagination} className="flex flex-wrap items-center justify-center gap-1.5">
      <Button
        variant="outline"
        size="icon"
        disabled={page <= 1}
        onClick={() => onPageChange(page - 1)}
        aria-label={t.common.previousPage}
      >
        <ChevronLeft aria-hidden />
      </Button>

      {paginationRange(page, totalPages).map((item) =>
        typeof item === 'number' ? (
          <Button
            key={item}
            variant={item === page ? 'dark' : 'ghost'}
            size="icon"
            aria-label={t.common.page(item)}
            aria-current={item === page ? 'page' : undefined}
            onClick={() => onPageChange(item)}
          >
            {item}
          </Button>
        ) : (
          <span key={item} className="flex size-11 items-center justify-center text-subtle" aria-hidden>
            …
          </span>
        ),
      )}

      <Button
        variant="outline"
        size="icon"
        disabled={page >= totalPages}
        onClick={() => onPageChange(page + 1)}
        aria-label={t.common.nextPage}
      >
        <ChevronRight aria-hidden />
      </Button>
    </nav>
  )
}

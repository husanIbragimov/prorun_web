export type PageItem = number | 'ellipsis-start' | 'ellipsis-end'

/**
 * Sahifa raqamlari ro'yxati: doim birinchi va oxirgi, joriy sahifa atrofida `siblings` tadan,
 * qolgani "…" bilan qisqartiriladi. Masalan: 1 … 4 5 6 … 12
 */
export function paginationRange(page: number, totalPages: number, siblings = 1): PageItem[] {
  // 1, oxirgi, joriy, ikki tomondagi qo'shnilar va ikkita "…" — shuncha joy bo'lsa hammasini ko'rsatamiz
  if (totalPages <= siblings * 2 + 5) return Array.from({ length: totalPages }, (_, i) => i + 1)

  const start = Math.max(2, page - siblings)
  const end = Math.min(totalPages - 1, page + siblings)
  const items: PageItem[] = [1]

  if (start > 2) items.push('ellipsis-start')
  for (let i = start; i <= end; i++) items.push(i)
  if (end < totalPages - 1) items.push('ellipsis-end')
  items.push(totalPages)

  return items
}

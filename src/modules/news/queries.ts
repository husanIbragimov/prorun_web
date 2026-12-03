import { useQuery } from '@tanstack/react-query'
import { newsApi } from './api'

export const newsKeys = {
  all: ['news'] as const,
  list: () => [...newsKeys.all, 'list'] as const,
  detail: (id: number) => [...newsKeys.all, 'detail', id] as const,
}

export function useNewsList() {
  return useQuery({ queryKey: newsKeys.list(), queryFn: newsApi.list, staleTime: 5 * 60_000 })
}

export function useNews(id: number) {
  return useQuery({
    queryKey: newsKeys.detail(id),
    queryFn: () => newsApi.detail(id),
    enabled: Number.isFinite(id),
  })
}

/** Aksiyalar alohida tab — kategoriya nomi bo'yicha ajratamiz */
export function isPromo(categoryTitle: string | null | undefined) {
  return /aksiya|promo|chegirma|акци/i.test(categoryTitle ?? '')
}

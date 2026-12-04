import { keepPreviousData, useInfiniteQuery, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { competitionApi } from './api'
import { renderCompetitionStory, type StoryContent } from './story'
import type { CompetitionFilters } from './types'

/** Kesh kalitlari bir joyda — invalidatsiya qilishda adashmaslik uchun */
export const competitionKeys = {
  all: ['competitions'] as const,
  categories: () => [...competitionKeys.all, 'categories'] as const,
  present: (filters: CompetitionFilters) => [...competitionKeys.all, 'present', filters] as const,
  future: (filters: CompetitionFilters) => [...competitionKeys.all, 'future', filters] as const,
  past: (filters: CompetitionFilters) => [...competitionKeys.all, 'past', filters] as const,
  detail: (id: number) => [...competitionKeys.all, 'detail', id] as const,
  participants: (competitionId: number, choiceId: number, search: string) =>
    [...competitionKeys.all, 'participants', competitionId, choiceId, search] as const,
  my: () => [...competitionKeys.all, 'my'] as const,
  myActive: () => [...competitionKeys.my(), 'active'] as const,
  myPast: () => [...competitionKeys.my(), 'past'] as const,
  qr: (competitionId: number) => [...competitionKeys.my(), 'qr', competitionId] as const,
  story: (content: StoryContent) => [...competitionKeys.all, 'story', content] as const,
}

export function useCategories() {
  return useQuery({
    queryKey: competitionKeys.categories(),
    queryFn: competitionApi.categories,
    staleTime: 30 * 60_000,
  })
}

export function usePresentCompetitions(filters: CompetitionFilters = {}) {
  return useQuery({
    queryKey: competitionKeys.present(filters),
    queryFn: () => competitionApi.present(filters),
    placeholderData: keepPreviousData,
  })
}

export function useFutureCompetitions(filters: CompetitionFilters = {}) {
  return useQuery({
    queryKey: competitionKeys.future(filters),
    queryFn: () => competitionApi.future(filters),
  })
}

export function usePastCompetitions(filters: CompetitionFilters = {}) {
  return useQuery({
    queryKey: competitionKeys.past(filters),
    queryFn: () => competitionApi.past(filters),
    placeholderData: keepPreviousData,
  })
}

export function useCompetition(id: number) {
  return useQuery({
    queryKey: competitionKeys.detail(id),
    queryFn: () => competitionApi.detail(id),
    enabled: Number.isFinite(id),
  })
}

export function useChoiceParticipants(competitionId: number, choiceId: number | undefined, search: string) {
  return useInfiniteQuery({
    queryKey: competitionKeys.participants(competitionId, choiceId ?? 0, search),
    queryFn: ({ pageParam }) => competitionApi.participants(competitionId, choiceId!, search || undefined, pageParam),
    initialPageParam: 1,
    getNextPageParam: (lastPage, _pages, lastPageParam) => (lastPage.next ? lastPageParam + 1 : undefined),
    enabled: choiceId !== undefined,
    placeholderData: keepPreviousData,
  })
}

export function useMyActiveCompetitions(enabled = true) {
  return useQuery({ queryKey: competitionKeys.myActive(), queryFn: competitionApi.myActive, enabled })
}

export function useMyPastCompetitions(enabled = true) {
  return useQuery({ queryKey: competitionKeys.myPast(), queryFn: competitionApi.myPast, enabled })
}

export function useParticipantQr(competitionId: number, enabled: boolean) {
  return useQuery({
    queryKey: competitionKeys.qr(competitionId),
    queryFn: () => competitionApi.qrCode(competitionId),
    enabled,
  })
}

export function useJoinCompetition(competitionId: number) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: competitionApi.join,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: competitionKeys.detail(competitionId) })
      void queryClient.invalidateQueries({ queryKey: competitionKeys.my() })
    },
  })
}

/** Instagram story rasmi (PNG). Kalit — matn va muqova: til almashsa rasm qayta chiziladi */
export function useCompetitionStory(content: StoryContent, enabled: boolean) {
  return useQuery({
    queryKey: competitionKeys.story(content),
    // URL kesh bilan birga yashaydi: rasm bir necha yuz KB, sahifada bitta-ikkita boʻladi
    queryFn: async () => {
      const blob = await renderCompetitionStory(content)
      return { blob, url: URL.createObjectURL(blob) }
    },
    enabled,
    staleTime: Infinity,
    retry: false,
    // Dark/light almashtirilganda oldingi rasm skeletonga aylanib miltillamasin
    placeholderData: keepPreviousData,
  })
}

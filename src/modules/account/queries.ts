import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { accountApi } from './api'
import type { ProfileUpdate } from './types'

export const accountKeys = {
  all: ['account'] as const,
  me: () => [...accountKeys.all, 'me'] as const,
  history: (userId: number) => [...accountKeys.all, 'history', userId] as const,
  countries: () => [...accountKeys.all, 'countries'] as const,
  sportClubs: () => [...accountKeys.all, 'sport-clubs'] as const,
}

export function useCompetitionHistory(userId: number | undefined) {
  return useQuery({
    queryKey: accountKeys.history(userId ?? 0),
    queryFn: () => accountApi.history(userId!),
    enabled: userId !== undefined,
  })
}

export function useCountries() {
  return useQuery({ queryKey: accountKeys.countries(), queryFn: accountApi.countries, staleTime: Infinity })
}

export function useSportClubs() {
  return useQuery({ queryKey: accountKeys.sportClubs(), queryFn: accountApi.sportClubs, staleTime: 10 * 60_000 })
}

export function useUpdateProfile(phoneNumber: string | undefined) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (values: ProfileUpdate) => accountApi.update(phoneNumber!, values),
    onSuccess: (profile) => {
      queryClient.setQueryData(accountKeys.me(), profile)
    },
  })
}

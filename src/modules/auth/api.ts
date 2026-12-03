import { toFormData } from '@/shared/api/formData'
import { http } from '@/shared/api/http'
import type { AuthTokens } from '@/shared/api/tokenStorage'
import type { Gender, ShirtSize } from '@/modules/account/types'

const BASE = '/account/api/v1'

export interface LoginResponse {
  success: boolean
  phone_number: string
  tokens: AuthTokens
}

export interface RegisterPayload {
  first_name: string
  last_name: string
  phone_number: string
  email: string
  password: string
  birthday: string
  gender: Gender
  size: ShirtSize
  country?: number
  avatar: File
}

export interface ResetPasswordPayload {
  code: string
  password: string
  password2: string
}

/** "+998 (90) 123-45-67" → "+998901234567" */
export function normalizePhone(value: string): string {
  const digits = value.replace(/\D/g, '')
  if (digits.length === 9) return `+998${digits}`
  return `+${digits}`
}

export const authApi = {
  login: (phone_number: string, password: string) =>
    http<LoginResponse>(`${BASE}/login/`, { method: 'POST', body: { phone_number, password } }),

  /** Avatar majburiy — backend multipart kutadi. Muvaffaqiyatda SMS kod yuboriladi. */
  register: (payload: RegisterPayload) =>
    http<{ success: boolean; message: string }>(`${BASE}/register/`, {
      method: 'POST',
      body: toFormData({ ...payload }),
    }),

  verify: (phone_number: string, code: string) =>
    http<{ status: boolean; message: string }>(`${BASE}/verify/`, {
      method: 'POST',
      body: toFormData({ phone_number, code }),
    }),

  resendCode: (phone_number: string) =>
    http<{ success: boolean; message: string }>(`${BASE}/re-verify-code/`, {
      method: 'POST',
      body: toFormData({ phone_number }),
    }),

  resetPassword: ({ code, ...rest }: ResetPasswordPayload) =>
    http<{ success: boolean; message: string }>(`${BASE}/forgot-password/${encodeURIComponent(code)}/`, {
      method: 'PATCH',
      body: { code, ...rest },
    }),

  logout: () => http<void>(`${BASE}/logout/`, { method: 'DELETE', auth: true }),
}

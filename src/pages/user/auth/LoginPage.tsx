import { useMutation } from '@tanstack/react-query'
import type { FormEvent } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { useAuth } from '@/modules/auth/context'
import { ApiError } from '@/shared/api/http'
import { FormField } from '@/shared/components/FormField'
import { PasswordInput } from '@/shared/components/PasswordInput'
import { PhoneInput } from '@/shared/components/PhoneInput'
import { ROUTES } from '@/shared/config/routes'
import { safeRedirect } from '@/shared/lib/safeRedirect'
import { useDocumentTitle } from '@/shared/lib/useDocumentTitle'
import { useT } from '@/shared/i18n/useT'
import { Button } from '@/shared/ui/button'
import { AuthCard, FormError } from './AuthCard'

export default function LoginPage() {
  const t = useT()
  const text = t.auth.login
  useDocumentTitle(text.title)
  const { login } = useAuth()
  const navigate = useNavigate()
  const [params] = useSearchParams()

  const mutation = useMutation({
    mutationFn: ({ phone, password }: { phone: string; password: string }) => login(phone, password),
    onSuccess: () => navigate(safeRedirect(params.get('next'), ROUTES.profile), { replace: true }),
  })

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    mutation.mutate({ phone: String(form.get('phone')), password: String(form.get('password')) })
  }

  return (
    <AuthCard
      title={text.title}
      description={text.description}
      footer={
        <>
          {text.noAccount} <Link to={ROUTES.register} className="font-semibold">{text.registerLink}</Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <FormField label={t.form.phone}>{(props) => <PhoneInput {...props} name="phone" required autoFocus />}</FormField>
        <FormField label={t.form.password}>
          {(props) => <PasswordInput {...props} name="password" autoComplete="current-password" required minLength={6} />}
        </FormField>
        <Link to={ROUTES.forgotPassword} className="self-end text-sm font-semibold">
          {text.forgot}
        </Link>
        <FormError message={mutation.error ? loginErrorMessage(mutation.error, text) : undefined} />
        <Button type="submit" size="lg" disabled={mutation.isPending}>
          {mutation.isPending ? text.submitting : text.submit}
        </Button>
      </form>
    </AuthCard>
  )
}

/** 400/401 — noto'g'ri ma'lumot; qolganlari (tarmoq, 5xx) — haqiqiy sababi ko'rsatiladi */
function loginErrorMessage(error: Error, text: { invalid: string; network: string }): string {
  if (error instanceof ApiError && (error.status === 400 || error.status === 401)) return text.invalid
  if (error instanceof TypeError) return text.network
  return error.message
}

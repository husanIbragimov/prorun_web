import { useMutation } from '@tanstack/react-query'
import type { FormEvent } from 'react'
import { Navigate, useNavigate, useSearchParams } from 'react-router-dom'
import { toast } from 'sonner'
import { authApi } from '@/modules/auth/api'
import { FormField } from '@/shared/components/FormField'
import { ROUTES } from '@/shared/config/routes'
import { useDocumentTitle } from '@/shared/lib/useDocumentTitle'
import { useT } from '@/shared/i18n/useT'
import { Button } from '@/shared/ui/button'
import { Input } from '@/shared/ui/input'
import { AuthCard, FormError } from './AuthCard'

export default function VerifyPage() {
  const t = useT()
  const text = t.auth.verify
  useDocumentTitle(text.documentTitle)
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const phone = params.get('phone') ?? ''

  const verify = useMutation({
    mutationFn: (code: string) => authApi.verify(phone, code),
    onSuccess: () => {
      toast.success(text.success)
      navigate(ROUTES.login, { replace: true })
    },
  })
  const resend = useMutation({
    mutationFn: () => authApi.resendCode(phone),
    onSuccess: () => toast.success(text.resent),
    onError: (error) => toast.error(error.message),
  })

  if (!phone) return <Navigate to={ROUTES.register} replace />

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    verify.mutate(String(new FormData(event.currentTarget).get('code')).trim())
  }

  return (
    <AuthCard title={text.title} description={text.description(phone)}>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <FormField label={t.form.smsCode}>
          {(props) => (
            <Input
              {...props}
              name="code"
              inputMode="numeric"
              autoComplete="one-time-code"
              pattern="\d{6}"
              maxLength={6}
              required
              className="text-center text-2xl tracking-[0.5em]"
            />
          )}
        </FormField>
        <FormError message={verify.isError ? text.invalid : undefined} />
        <Button type="submit" size="lg" disabled={verify.isPending}>
          {verify.isPending ? text.submitting : text.submit}
        </Button>
        <Button type="button" variant="ghost" disabled={resend.isPending} onClick={() => resend.mutate()}>
          {text.resend}
        </Button>
      </form>
    </AuthCard>
  )
}

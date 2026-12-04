import { useMutation } from '@tanstack/react-query'
import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { authApi, normalizePhone } from '@/modules/auth/api'
import { FormField } from '@/shared/components/FormField'
import { PasswordInput } from '@/shared/components/PasswordInput'
import { PhoneInput } from '@/shared/components/PhoneInput'
import { ROUTES } from '@/shared/config/routes'
import { useDocumentTitle } from '@/shared/lib/useDocumentTitle'
import { useT } from '@/shared/i18n/useT'
import { Button } from '@/shared/ui/button'
import { Input } from '@/shared/ui/input'
import { AuthCard, FormError } from './AuthCard'

/** 2 bosqich: telefon → SMS kod; kod + yangi parol → saqlash */
export default function ForgotPasswordPage() {
  const t = useT()
  const text = t.auth.forgot
  useDocumentTitle(text.title)
  const navigate = useNavigate()
  const [phone, setPhone] = useState<string>()
  const [mismatch, setMismatch] = useState(false)

  const sendCode = useMutation({ mutationFn: authApi.resendCode, onSuccess: (_, sentTo) => setPhone(sentTo) })
  const reset = useMutation({
    mutationFn: authApi.resetPassword,
    onSuccess: () => {
      toast.success(text.success)
      navigate(ROUTES.login, { replace: true })
    },
  })

  const handlePhone = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    sendCode.mutate(normalizePhone(String(new FormData(event.currentTarget).get('phone'))))
  }

  const handleReset = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const password = String(form.get('password'))
    const password2 = String(form.get('password2'))
    setMismatch(password !== password2)
    if (password !== password2) return
    reset.mutate({ code: String(form.get('code')).trim(), password, password2 })
  }

  return (
    <AuthCard
      title={text.title}
      description={phone ? text.descriptionCode(phone) : text.descriptionPhone}
      footer={<Link to={ROUTES.login} className="font-semibold">{text.back}</Link>}
    >
      {!phone ? (
        <form onSubmit={handlePhone} className="flex flex-col gap-4">
          <FormField label={t.form.phone}>
            {(props) => <PhoneInput {...props} name="phone" required autoFocus />}
          </FormField>
          <FormError message={sendCode.error?.message} />
          <Button type="submit" size="lg" disabled={sendCode.isPending}>
            {text.sendCode}
          </Button>
        </form>
      ) : (
        <form onSubmit={handleReset} className="flex flex-col gap-4">
          <FormField label={t.form.smsCode}>
            {(props) => <Input {...props} name="code" inputMode="numeric" autoComplete="one-time-code" maxLength={6} required />}
          </FormField>
          <FormField label={text.newPassword} hint={t.form.passwordHint}>
            {(props) => <PasswordInput {...props} name="password" autoComplete="new-password" minLength={6} maxLength={16} required />}
          </FormField>
          <FormField label={t.form.repeatPassword} error={mismatch ? t.form.passwordMismatch : undefined}>
            {(props) => <PasswordInput {...props} name="password2" autoComplete="new-password" minLength={6} maxLength={16} required />}
          </FormField>
          <FormError message={reset.error?.message} />
          <Button type="submit" size="lg" disabled={reset.isPending}>
            {text.submit}
          </Button>
        </form>
      )}
    </AuthCard>
  )
}

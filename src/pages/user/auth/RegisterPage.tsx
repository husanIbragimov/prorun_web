import { useMutation } from '@tanstack/react-query'
import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCountries } from '@/modules/account/queries'
import { MAX_AVATAR_MB, SHIRT_SIZES, type Gender, type ShirtSize } from '@/modules/account/types'
import { authApi, normalizePhone, type RegisterPayload } from '@/modules/auth/api'
import { fieldErrors } from '@/shared/api/fieldErrors'
import { FormField } from '@/shared/components/FormField'
import { PasswordInput } from '@/shared/components/PasswordInput'
import { PhoneInput } from '@/shared/components/PhoneInput'
import { UserAvatar } from '@/shared/components/UserAvatar'
import { ROUTES } from '@/shared/config/routes'
import { useDocumentTitle } from '@/shared/lib/useDocumentTitle'
import { useT } from '@/shared/i18n/useT'
import { Button } from '@/shared/ui/button'
import { Input } from '@/shared/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/shared/ui/select'
import { AuthCard, FormError } from './AuthCard'

/** Ko'pchilik foydalanuvchi O'zbekistondan — 240 ta mamlakat ichidan qidirmasligi uchun */
const DEFAULT_COUNTRY_NAME = 'Uzbekistan'
/** Backend maydonlari — xatosi shu maydon ostida chiqadi, qolganlari umumiy xabar bo'ladi */
const FORM_FIELDS = ['first_name', 'last_name', 'phone_number', 'email', 'birthday', 'gender', 'size', 'country', 'avatar', 'password']

export default function RegisterPage() {
  const t = useT()
  const text = t.auth.register
  useDocumentTitle(text.title)
  const navigate = useNavigate()
  const { data: countries = [] } = useCountries()
  const register = useMutation({ mutationFn: authApi.register })
  const [avatarError, setAvatarError] = useState<string>()
  const [preview, setPreview] = useState<string>()

  // Oldingi tanlangan rasm xotirada qolmasligi uchun
  useEffect(() => {
    if (!preview) return
    return () => URL.revokeObjectURL(preview)
  }, [preview])

  const errors = fieldErrors(register.error)
  const hasFieldError = FORM_FIELDS.some((field) => errors[field])
  const defaultCountry = countries.find((country) => country.name === DEFAULT_COUNTRY_NAME)
  const [today] = useState(() => new Date().toISOString().slice(0, 10))

  const handleAvatar = (event: ChangeEvent<HTMLInputElement>) => {
    const input = event.currentTarget
    const file = input.files?.[0]
    const tooBig = Boolean(file && file.size > MAX_AVATAR_MB * 1024 * 1024)
    const message = tooBig ? text.avatarTooBig(MAX_AVATAR_MB) : ''
    input.setCustomValidity(message)
    setAvatarError(message || undefined)
    setPreview(file && !tooBig ? URL.createObjectURL(file) : undefined)
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const text = (key: string) => String(form.get(key) ?? '').trim()
    const phone = normalizePhone(text('phone'))
    const country = Number(text('country'))

    const payload: RegisterPayload = {
      first_name: text('first_name'),
      last_name: text('last_name'),
      phone_number: phone,
      email: text('email'),
      password: String(form.get('password')),
      birthday: text('birthday'),
      gender: (text('gender') || 'none') as Gender,
      size: (text('size') || 'none') as ShirtSize,
      country: country || undefined,
      avatar: form.get('avatar') as File,
    }

    register.mutate(payload, {
      onSuccess: () => navigate(`${ROUTES.verify}?phone=${encodeURIComponent(phone)}`),
    })
  }

  return (
    <AuthCard
      title={text.title}
      description={text.description}
      footer={
        <>
          {text.hasAccount} <Link to={ROUTES.login} className="font-semibold">{text.loginLink}</Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2">
        <FormField label={t.form.firstName} hint={t.form.latinHint} error={errors.first_name}>
          {(props) => (
            <Input {...props} name="first_name" autoComplete="given-name" required maxLength={50} pattern="[A-Za-z' ʻʼ‘’`\-]+" title={t.form.latinOnly} />
          )}
        </FormField>
        <FormField label={t.form.lastName} hint={t.form.latinHint} error={errors.last_name}>
          {(props) => (
            <Input {...props} name="last_name" autoComplete="family-name" required maxLength={50} pattern="[A-Za-z' ʻʼ‘’`\-]+" title={t.form.latinOnly} />
          )}
        </FormField>
        <FormField label={t.form.phone} hint={text.phoneHint} error={errors.phone_number} className="sm:col-span-2">
          {(props) => <PhoneInput {...props} name="phone" required />}
        </FormField>
        <FormField label={t.form.email} error={errors.email} className="sm:col-span-2">
          {(props) => <Input {...props} name="email" type="email" autoComplete="email" required />}
        </FormField>
        <FormField label={t.form.birthday} error={errors.birthday}>
          {(props) => <Input {...props} name="birthday" type="date" autoComplete="bday" min="1920-01-01" max={today} required />}
        </FormField>
        <FormField label={t.form.gender} error={errors.gender}>
          {(props) => (
            <Select name="gender" defaultValue="male" required>
              <SelectTrigger {...props}>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {(['male', 'female'] as Gender[]).map((gender) => (
                  <SelectItem key={gender} value={gender}>
                    {t.gender[gender]}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        </FormField>
        <FormField label={t.form.shirtSize} error={errors.size}>
          {(props) => (
            <Select name="size" defaultValue="m">
              <SelectTrigger {...props}>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {SHIRT_SIZES.map((size) => (
                  <SelectItem key={size} value={size}>
                    {size.toUpperCase()}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        </FormField>
        <FormField label={t.form.country} error={errors.country}>
          {(props) => (
            // Mamlakatlar yuklangach defaultValue qo'llanishi uchun key
            <Select key={defaultCountry?.id ?? 'loading'} name="country" defaultValue={defaultCountry ? String(defaultCountry.id) : undefined}>
              <SelectTrigger {...props}>
                <SelectValue placeholder={t.common.choose} />
              </SelectTrigger>
              <SelectContent>
                {countries.map((country) => (
                  <SelectItem key={country.id} value={String(country.id)}>
                    {country.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        </FormField>
        <FormField
          label={t.form.avatar}
          hint={text.avatarHint(MAX_AVATAR_MB)}
          error={avatarError ?? errors.avatar}
          className="sm:col-span-2"
        >
          {(props) => (
            <div className="flex items-center gap-3">
              <UserAvatar src={preview} className="size-12 shrink-0" />
              <Input {...props} name="avatar" type="file" accept="image/*" required onChange={handleAvatar} className="pt-2.5" />
            </div>
          )}
        </FormField>
        <FormField label={t.form.password} hint={t.form.passwordHint} error={errors.password} className="sm:col-span-2">
          {(props) => <PasswordInput {...props} name="password" autoComplete="new-password" required minLength={6} maxLength={16} />}
        </FormField>

        <div className="flex flex-col gap-4 sm:col-span-2">
          <FormError message={register.error && !hasFieldError ? register.error.message : undefined} />
          <Button type="submit" size="lg" disabled={register.isPending}>
            {register.isPending ? t.common.sending : text.submit}
          </Button>
        </div>
      </form>
    </AuthCard>
  )
}

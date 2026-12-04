import { useMutation } from '@tanstack/react-query'
import { Camera, UserRound } from 'lucide-react'
import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from 'react'
import { flushSync } from 'react-dom'
import { Link, useNavigate } from 'react-router-dom'
import { CountryCombobox } from '@/modules/account/components/CountryCombobox'
import { useCountries } from '@/modules/account/queries'
import { MAX_AVATAR_MB, SHIRT_SIZES, shirtSizeLabel, type Gender, type ShirtSize } from '@/modules/account/types'
import { authApi, normalizePhone, type RegisterPayload } from '@/modules/auth/api'
import { fieldErrors } from '@/shared/api/fieldErrors'
import { ChoiceChips } from '@/shared/components/ChoiceChips'
import { FormField } from '@/shared/components/FormField'
import { PasswordInput } from '@/shared/components/PasswordInput'
import { PhoneInput } from '@/shared/components/PhoneInput'
import { UserAvatar } from '@/shared/components/UserAvatar'
import { ROUTES } from '@/shared/config/routes'
import { useDocumentTitle } from '@/shared/lib/useDocumentTitle'
import { cn } from '@/shared/lib/utils'
import { useT } from '@/shared/i18n/useT'
import { Button, buttonVariants } from '@/shared/ui/button'
import { Input } from '@/shared/ui/input'
import { Progress } from '@/shared/ui/progress'
import { Heading, Text } from '@/shared/ui/typography'
import { AuthCard, FormError } from './AuthCard'

/** Ko'pchilik foydalanuvchi O'zbekistondan — 240 ta mamlakat ichidan qidirmasligi uchun */
const DEFAULT_COUNTRY_NAME = 'Uzbekistan'
/**
 * Uzun forma 3 qadamga bo'lingan — har birida 3–4 maydon, ekranga scrollsiz sig'adi.
 * Backend maydon nomlari: server xatosi qaysi qadamda bo'lsa, o'sha qadamga qaytamiz.
 */
const STEPS = [
  ['first_name', 'last_name', 'birthday', 'gender'],
  ['phone_number', 'email', 'password'],
  ['avatar', 'size', 'country'],
] as const
const LAST_STEP = STEPS.length - 1
const AVATAR_HINT_ID = 'register-avatar-hint'
const NAME_PATTERN = "[A-Za-z' ʻʼ‘’`\\-]+"

type FormControl = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement

export default function RegisterPage() {
  const t = useT()
  const text = t.auth.register
  useDocumentTitle(text.title)
  const navigate = useNavigate()
  const { data: countries = [] } = useCountries()
  const register = useMutation({ mutationFn: authApi.register })
  const formRef = useRef<HTMLFormElement>(null)
  const [step, setStep] = useState(0)
  const [avatarError, setAvatarError] = useState<string>()
  const [passwordMismatch, setPasswordMismatch] = useState(false)
  const [preview, setPreview] = useState<string>()

  // Oldingi tanlangan rasm xotirada qolmasligi uchun
  useEffect(() => {
    if (!preview) return
    return () => URL.revokeObjectURL(preview)
  }, [preview])

  const errors = fieldErrors(register.error)
  const hasFieldError = STEPS.some((fields) => fields.some((field) => errors[field]))
  const defaultCountry = countries.find((country) => country.name === DEFAULT_COUNTRY_NAME)
  const [today] = useState(() => new Date().toISOString().slice(0, 10))

  /** Qadamni almashtirib, sarlavhasiga fokus beradi — ekran o'quvchi va mobil scroll uchun */
  const goTo = (index: number) => {
    flushSync(() => setStep(index))
    formRef.current?.querySelector<HTMLElement>(`[data-step-title="${index}"]`)?.focus()
  }

  /** Backend parol tasdig'ini tekshirmaydi — mos kelmasa, tasdiq maydoni brauzer validatsiyasidan o'tmaydi */
  const checkPasswords = () => {
    const elements = formRef.current?.elements
    const password = elements?.namedItem('password')
    const confirm = elements?.namedItem('password_confirm')
    if (!(password instanceof HTMLInputElement) || !(confirm instanceof HTMLInputElement)) return
    const mismatch = Boolean(confirm.value) && password.value !== confirm.value
    confirm.setCustomValidity(mismatch ? t.form.passwordMismatch : '')
    setPasswordMismatch(mismatch)
  }

  /** Qadamdagi birinchi noto'g'ri maydonni brauzer xabari bilan ko'rsatadi */
  const validateStep = (index: number) => {
    checkPasswords()
    const fieldset = formRef.current?.querySelector<HTMLFieldSetElement>(`fieldset[data-step="${index}"]`)
    const invalid = Array.from(fieldset?.elements ?? []).find(
      (element): element is FormControl => 'checkValidity' in element && !(element as FormControl).checkValidity(),
    )
    if (!invalid) return true
    if (step !== index) flushSync(() => setStep(index))
    invalid.reportValidity()
    if (invalid.name === 'avatar') setAvatarError(invalid.validationMessage)
    return false
  }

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
    if (step < LAST_STEP) {
      if (validateStep(step)) goTo(step + 1)
      return
    }
    // Yashirin qadamlar brauzer validatsiyasini to'sib qo'ymasligi uchun forma `noValidate` — hammasini o'zimiz tekshiramiz
    if (!STEPS.every((_, index) => validateStep(index))) return

    const form = new FormData(event.currentTarget)
    const value = (key: string) => String(form.get(key) ?? '').trim()
    const phone = normalizePhone(value('phone'))
    const country = Number(value('country'))

    const payload: RegisterPayload = {
      first_name: value('first_name'),
      last_name: value('last_name'),
      phone_number: phone,
      email: value('email'),
      password: String(form.get('password')),
      birthday: value('birthday'),
      gender: (value('gender') || 'none') as Gender,
      size: (value('size') || 'none') as ShirtSize,
      country: country || undefined,
      avatar: form.get('avatar') as File,
    }

    register.mutate(payload, {
      onSuccess: () => navigate(`${ROUTES.verify}?phone=${encodeURIComponent(phone)}`),
      onError: (error) => {
        const failed = fieldErrors(error)
        const index = STEPS.findIndex((fields) => fields.some((field) => failed[field]))
        if (index >= 0 && index !== step) goTo(index)
      },
    })
  }

  return (
    <AuthCard
      title={text.title}
      description={step === 0 ? text.description : undefined}
      footer={
        <>
          {text.hasAccount} <Link to={ROUTES.login} className="font-semibold">{text.loginLink}</Link>
        </>
      }
    >
      <form ref={formRef} onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
        <div className="flex flex-col gap-2.5">
          <div className="flex items-baseline justify-between gap-3">
            {STEPS.map((_, index) => (
              <Heading
                key={index}
                as="h2"
                variant="title"
                data-step-title={index}
                tabIndex={-1}
                hidden={index !== step}
                className="outline-none"
              >
                {text.steps[index]}
              </Heading>
            ))}
            <Text as="span" variant="caption" tone="muted" className="shrink-0">
              {text.stepOf(step + 1, STEPS.length)}
            </Text>
          </div>
          <Progress value={((step + 1) / STEPS.length) * 100} aria-label={text.stepOf(step + 1, STEPS.length)} />
        </div>

        {/* Barcha qadamlar DOM'da qoladi (hidden) — qiymatlar saqlanadi va bitta FormData bilan yuboriladi */}
        <fieldset data-step={0} hidden={step !== 0} className="grid min-w-0 grid-cols-2 gap-x-3 gap-y-4 sm:gap-x-4">
          <FormField label={t.form.firstName} hint={t.form.latinHint} error={errors.first_name}>
            {(props) => (
              <Input {...props} name="first_name" autoComplete="given-name" required maxLength={50} pattern={NAME_PATTERN} title={t.form.latinOnly} />
            )}
          </FormField>
          <FormField label={t.form.lastName} hint={t.form.latinHint} error={errors.last_name}>
            {(props) => (
              <Input {...props} name="last_name" autoComplete="family-name" required maxLength={50} pattern={NAME_PATTERN} title={t.form.latinOnly} />
            )}
          </FormField>
          <FormField label={t.form.birthday} error={errors.birthday} className="col-span-2 sm:col-span-1">
            {(props) => <Input {...props} name="birthday" type="date" autoComplete="bday" min="1920-01-01" max={today} required />}
          </FormField>
          <div className="col-span-2 sm:col-span-1">
            <ChoiceChips
              legend={t.form.gender}
              name="gender"
              required
              error={errors.gender}
              className="grid-cols-2"
              options={(['male', 'female'] as Gender[]).map((gender) => ({ value: gender, label: t.gender[gender] }))}
            />
          </div>
        </fieldset>

        <fieldset data-step={1} hidden={step !== 1} className="grid min-w-0 grid-cols-2 gap-x-3 gap-y-4 sm:gap-x-4">
          <FormField label={t.form.phone} hint={text.phoneHint} error={errors.phone_number} className="col-span-2">
            {(props) => <PhoneInput {...props} name="phone" required />}
          </FormField>
          <FormField label={t.form.email} error={errors.email} className="col-span-2">
            {(props) => <Input {...props} name="email" type="email" autoComplete="email" required />}
          </FormField>
          <FormField label={t.form.password} hint={t.form.passwordHint} error={errors.password}>
            {(props) => (
              <PasswordInput
                {...props}
                name="password"
                autoComplete="new-password"
                required
                minLength={6}
                maxLength={16}
                onChange={passwordMismatch ? checkPasswords : undefined}
              />
            )}
          </FormField>
          {/* Faqat frontend tekshiruvi uchun — payload'ga qo'shilmaydi */}
          <FormField label={t.form.repeatPassword} error={passwordMismatch ? t.form.passwordMismatch : undefined}>
            {(props) => (
              <PasswordInput
                {...props}
                name="password_confirm"
                autoComplete="new-password"
                required
                maxLength={16}
                onBlur={checkPasswords}
                onChange={passwordMismatch ? checkPasswords : undefined}
              />
            )}
          </FormField>
        </fieldset>

        <fieldset data-step={2} hidden={step !== 2} className="flex min-w-0 flex-col gap-4">
          <FormField label={t.form.avatar} error={avatarError ?? errors.avatar}>
            {(props) => (
              <div className="flex items-center gap-4">
                {preview ? (
                  <UserAvatar src={preview} className="size-16 shrink-0" />
                ) : (
                  <span className="flex size-16 shrink-0 items-center justify-center rounded-full bg-muted text-subtle">
                    <UserRound className="size-7" aria-hidden />
                  </span>
                )}
                {/* Izoh tugma yonida — mobilda forma balandligini tejaydi */}
                <div className="flex min-w-0 flex-col items-start gap-1.5">
                  <label
                    className={cn(
                      buttonVariants({ variant: 'outline', size: 'sm' }),
                      'relative cursor-pointer has-focus-visible:ring-[3px] has-focus-visible:ring-ring/40',
                    )}
                  >
                    <Camera aria-hidden />
                    {preview ? text.changePhoto : text.choosePhoto}
                    <input {...props} name="avatar" type="file" accept="image/*" required onChange={handleAvatar} className="sr-only" aria-describedby={props['aria-describedby'] ?? AVATAR_HINT_ID} />
                  </label>
                  {!avatarError && !errors.avatar && (
                    <Text as="span" id={AVATAR_HINT_ID} variant="caption" tone="muted">
                      {text.avatarHint(MAX_AVATAR_MB)}
                    </Text>
                  )}
                </div>
              </div>
            )}
          </FormField>
          <ChoiceChips
            legend={t.form.shirtSize}
            name="size"
            defaultValue="m"
            error={errors.size}
            className="grid-cols-4"
            options={SHIRT_SIZES.map((size) => ({ value: size, label: shirtSizeLabel(size) }))}
          />
          <FormField label={t.form.country} error={errors.country}>
            {(props) => (
              // Mamlakatlar yuklangach defaultValue qo'llanishi uchun key
              <CountryCombobox {...props} key={defaultCountry?.id ?? 'loading'} name="country" countries={countries} defaultValue={defaultCountry?.id} />
            )}
          </FormField>
        </fieldset>

        <FormError message={register.error && !hasFieldError ? register.error.message : undefined} />
        <div className="flex gap-3">
          {step > 0 && (
            <Button type="button" variant="outline" size="lg" onClick={() => goTo(step - 1)}>
              {text.back}
            </Button>
          )}
          <Button type="submit" size="lg" disabled={register.isPending} className="flex-1">
            {step < LAST_STEP ? text.next : register.isPending ? t.common.sending : text.submit}
          </Button>
        </div>
      </form>
    </AuthCard>
  )
}

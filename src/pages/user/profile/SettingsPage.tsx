import { useState, type FormEvent } from 'react'
import { toast } from 'sonner'
import { useCountries, useSportClubs, useUpdateProfile } from '@/modules/account/queries'
import { GENDERS, SHIRT_SIZES, shirtSizeLabel, type Gender, type ProfileUpdate, type ShirtSize } from '@/modules/account/types'
import { useAuth } from '@/modules/auth/context'
import { FormField } from '@/shared/components/FormField'
import { useDocumentTitle } from '@/shared/lib/useDocumentTitle'
import { useT } from '@/shared/i18n/useT'
import { Button } from '@/shared/ui/button'
import { Card } from '@/shared/ui/card'
import { Input } from '@/shared/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/shared/ui/select'
import { Heading } from '@/shared/ui/typography'

const NONE = 'none'

export default function SettingsPage() {
  const t = useT()
  useDocumentTitle(t.nav.settings)
  const { user } = useAuth()
  const { data: countries = [] } = useCountries()
  const { data: clubs = [] } = useSportClubs()
  const update = useUpdateProfile(user?.phone_number)
  const [error, setError] = useState<string>()

  if (!user) return null

  /** Brauzerning FormData API'si orqali — har bir maydon uchun alohida state kerak emas */
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError(undefined)
    const form = new FormData(event.currentTarget)
    const text = (key: string) => String(form.get(key) ?? '').trim()
    const id = (key: string) => (text(key) && text(key) !== NONE ? Number(text(key)) : '')

    const values: ProfileUpdate = {
      first_name: text('first_name'),
      last_name: text('last_name'),
      email: text('email'),
      birthday: text('birthday') || undefined,
      gender: (text('gender') || NONE) as Gender,
      size: (text('size') || NONE) as ShirtSize,
      country: id('country'),
      sport_club: id('sport_club'),
    }

    update.mutate(values, {
      onSuccess: () => toast.success(t.settings.saved),
      onError: (err) => setError(err.message),
    })
  }

  return (
    <Card className="max-w-3xl gap-6 p-6 sm:p-8">
      <Heading as="h2" variant="h3">
        {t.profile.personal}
      </Heading>

      <form onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2">
        <FormField label={t.form.firstName}>{(props) => <Input {...props} name="first_name" defaultValue={user.first_name ?? ''} required />}</FormField>
        <FormField label={t.form.lastName}>{(props) => <Input {...props} name="last_name" defaultValue={user.last_name ?? ''} required />}</FormField>
        <FormField label={t.form.email}>{(props) => <Input {...props} name="email" type="email" defaultValue={user.email ?? ''} />}</FormField>
        <FormField label={t.form.birthday}>{(props) => <Input {...props} name="birthday" type="date" defaultValue={user.birthday ?? ''} />}</FormField>

        <FormField label={t.form.gender}>
          {(props) => (
            <Select name="gender" defaultValue={user.gender ?? NONE}>
              <SelectTrigger {...props}>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {GENDERS.map((gender) => (
                  <SelectItem key={gender} value={gender}>
                    {t.gender[gender]}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        </FormField>

        <FormField label={t.form.shirtSize}>
          {(props) => (
            <Select name="size" defaultValue={user.size ?? NONE}>
              <SelectTrigger {...props}>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={NONE}>{t.common.notSelected}</SelectItem>
                {SHIRT_SIZES.map((size) => (
                  <SelectItem key={size} value={size}>
                    {shirtSizeLabel(size)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        </FormField>

        <FormField label={t.form.country}>
          {(props) => (
            <Select name="country" defaultValue={user.country ? String(user.country) : NONE}>
              <SelectTrigger {...props}>
                <SelectValue placeholder={t.common.choose} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={NONE}>{t.common.notSelected}</SelectItem>
                {countries.map((country) => (
                  <SelectItem key={country.id} value={String(country.id)}>
                    {country.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        </FormField>

        <FormField label={t.form.club}>
          {(props) => (
            <Select name="sport_club" defaultValue={user.sport_club ? String(user.sport_club) : NONE}>
              <SelectTrigger {...props}>
                <SelectValue placeholder={t.common.choose} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={NONE}>{t.settings.notMember}</SelectItem>
                {clubs.map((club) => (
                  <SelectItem key={club.id} value={String(club.id)}>
                    {club.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        </FormField>

        {error && (
          <p role="alert" className="rounded-lg bg-danger-soft px-4 py-3 text-sm text-danger-soft-foreground sm:col-span-2">
            {error}
          </p>
        )}

        <div className="sm:col-span-2">
          <Button type="submit" size="lg" disabled={update.isPending}>
            {update.isPending ? t.common.saving : t.common.save}
          </Button>
        </div>
      </form>
    </Card>
  )
}

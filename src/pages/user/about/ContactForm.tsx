import type { FormEvent } from 'react'
import { FormField } from '@/shared/components/FormField'
import { useT } from '@/shared/i18n/useT'
import { Button } from '@/shared/ui/button'
import { Input } from '@/shared/ui/input'
import { Textarea } from '@/shared/ui/textarea'
import { Heading } from '@/shared/ui/typography'

/**
 * Backendda xabar qabul qiluvchi endpoint yo'q, shuning uchun forma foydalanuvchining
 * pochta ilovasini tayyor xat bilan ochadi (brauzerning mailto: imkoniyati).
 */
export function ContactForm() {
  const { form: text } = useT().about

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const subject = encodeURIComponent(text.subject(String(form.get('name'))))
    const body = encodeURIComponent(`${String(form.get('message'))}\n\n— ${String(form.get('name'))}, ${String(form.get('email'))}`)
    window.location.href = `mailto:info@prorun.uz?subject=${subject}&body=${body}`
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-[1.4_1_460px] flex-col gap-4 rounded-3xl border bg-card p-7 sm:p-9">
      <Heading as="h2" variant="h2">
        {text.title}
      </Heading>
      <div className="grid gap-4 sm:grid-cols-2">
        <FormField label={text.name}>{(props) => <Input {...props} name="name" placeholder={text.namePlaceholder} required />}</FormField>
        <FormField label={text.email}>
          {(props) => <Input {...props} name="email" type="email" placeholder="email@misol.uz" required />}
        </FormField>
      </div>
      <FormField label={text.message}>
        {(props) => <Textarea {...props} name="message" rows={5} placeholder={text.messagePlaceholder} required />}
      </FormField>
      <Button type="submit" size="lg" className="self-start">
        {text.submit}
      </Button>
    </form>
  )
}

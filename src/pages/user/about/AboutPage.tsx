import { Plus } from 'lucide-react'
import { EXTERNAL_LINKS } from '@/shared/config/routes'
import { useT } from '@/shared/i18n/useT'
import { useDocumentTitle } from '@/shared/lib/useDocumentTitle'
import { Badge } from '@/shared/ui/badge'
import { Button } from '@/shared/ui/button'
import { Heading, Text } from '@/shared/ui/typography'
import { ContactForm } from './ContactForm'

export default function AboutPage() {
  const t = useT()
  const about = t.about
  useDocumentTitle(t.nav.about)

  const stats = [
    { value: '2017', label: about.stats.since },
    { value: '11+', label: about.stats.yearly },
    { value: '600 m – 42 km', label: about.stats.distances },
    { value: '3', label: about.stats.regions },
  ]
  const contacts: { label: string; value: string; href?: string }[] = [
    { label: about.email, value: 'info@prorun.uz', href: EXTERNAL_LINKS.email },
    { label: about.phone, value: '+998 98 999 00 66', href: EXTERNAL_LINKS.phone },
    { label: about.addressLabel, value: about.address },
  ]

  return (
    <div className="flex flex-col gap-[72px] pt-8 pb-24 max-md:gap-12 md:pt-12">
      <section className="page-container flex max-w-4xl flex-col gap-5">
        <Badge size="lg">{about.badge}</Badge>
        <Heading as="h1" variant="display" className="text-[clamp(36px,4.5vw,52px)]">
          {about.title}
        </Heading>
        <Text variant="lead">{about.lead}</Text>
      </section>

      <section className="page-container">
        <dl className="grid overflow-hidden rounded-3xl border bg-card sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse gap-1 border-b px-6 py-7 sm:border-r lg:border-b-0 lg:last:border-r-0">
              <dt className="text-[15px] text-muted-foreground">{stat.label}</dt>
              {/* "600 m – 42 km" bitta qatorda qolishi uchun — lg da 4 ustun tor, shrift ekran kengligiga qarab kichrayadi */}
              <dd className="text-[34px] font-extrabold whitespace-nowrap text-primary lg:text-[clamp(26px,2.6vw,34px)]">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="page-container">
        <Heading as="h2" variant="h2" className="mb-6">
          {about.whatWeDo}
        </Heading>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {about.services.map((item, index) => (
            <div key={item.title} className="flex flex-col gap-2.5 rounded-card border bg-card p-6">
              <span className="flex size-11 items-center justify-center rounded-lg bg-secondary font-extrabold text-secondary-foreground">
                {index + 1}
              </span>
              <h3 className="text-lg font-bold">{item.title}</h3>
              <p className="text-[15px] leading-relaxed text-muted-foreground">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="page-container">
        <Heading as="h2" variant="h2" className="mb-6">
          {about.team}
        </Heading>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {about.members.map((member) => (
            <div key={member.name} className="flex items-center gap-4 rounded-card border bg-card p-6">
              <span className="flex size-16 shrink-0 items-center justify-center rounded-full bg-secondary text-xl font-extrabold text-secondary-foreground">
                {member.initials}
              </span>
              <div>
                <div className="text-[17px] font-bold">{member.name}</div>
                <div className="text-sm text-muted-foreground">{member.role}</div>
              </div>
            </div>
          ))}
          <div className="flex items-center gap-4 rounded-card border-2 border-dashed border-input bg-card p-6">
            <span className="flex size-16 shrink-0 items-center justify-center rounded-full bg-muted text-muted-foreground">
              <Plus className="size-6" aria-hidden />
            </span>
            <div>
              <div className="text-[17px] font-bold">{about.volunteers}</div>
              <a href="#aloqa" className="text-sm font-semibold">
                {about.joinUs}
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="aloqa" className="page-container flex scroll-mt-24 flex-wrap gap-6">
        <div className="flex flex-[1_1_380px] flex-col gap-[22px] rounded-3xl bg-ink p-7 text-on-ink sm:p-9">
          <Heading as="h2" variant="h2" className="text-white">
            {about.contacts}
          </Heading>
          {contacts.map((contact) => (
            <div key={contact.label}>
              <div className="mb-1 text-[13px] tracking-[0.06em] text-on-ink-muted uppercase">{contact.label}</div>
              {contact.href ? (
                <a href={contact.href} className="text-[17px] leading-normal font-semibold text-white hover:text-secondary">
                  {contact.value}
                </a>
              ) : (
                <div className="text-[17px] leading-normal font-semibold text-white">{contact.value}</div>
              )}
            </div>
          ))}
          <div className="mt-auto flex flex-wrap gap-2.5">
            <Button asChild variant="white">
              <a href={EXTERNAL_LINKS.email}>{about.becomeSponsor}</a>
            </Button>
            <Button asChild variant="outline-light">
              <a href={EXTERNAL_LINKS.telegram} target="_blank" rel="noreferrer">
                {about.becomeVolunteer}
              </a>
            </Button>
          </div>
        </div>
        <ContactForm />
      </section>
    </div>
  )
}

import { EXTERNAL_LINKS } from '@/shared/config/routes'
import { useT } from '@/shared/i18n/useT'
import { Button } from '@/shared/ui/button'
import { Heading } from '@/shared/ui/typography'

export function TelegramBanner() {
  const { telegram } = useT().home

  return (
    <section className="page-container">
      <div className="flex flex-wrap items-center justify-between gap-7 rounded-hero bg-primary px-6 py-10 text-white sm:px-12 sm:py-11">
        <div className="flex flex-[1_1_460px] flex-col gap-2.5">
          <Heading as="h2" variant="h2" className="text-white">
            {telegram.title}
          </Heading>
          <p className="max-w-[560px] text-[17px] leading-relaxed text-secondary">
            {telegram.text}
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button asChild size="lg" variant="white">
            <a href={EXTERNAL_LINKS.telegramBot} target="_blank" rel="noreferrer">
              {telegram.openBot}
            </a>
          </Button>
          <Button asChild size="lg" variant="outline-light">
            <a href={EXTERNAL_LINKS.telegram} target="_blank" rel="noreferrer">
              {telegram.channel}
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}

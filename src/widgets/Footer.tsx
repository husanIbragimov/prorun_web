import type { ReactNode } from 'react'
import type { IconType } from 'react-icons'
import { SiFacebook, SiInstagram, SiStrava, SiTelegram } from 'react-icons/si'
import { Link } from 'react-router-dom'
import { Logo } from '@/shared/components/Logo'
import { EXTERNAL_LINKS, ROUTES } from '@/shared/config/routes'
import { useT } from '@/shared/i18n/useT'

const CURRENT_YEAR = new Date().getFullYear()

const LINK_CLASS = 'text-[15px] text-on-ink hover:text-white'

const SOCIALS: { label: string; href: string; icon: IconType }[] = [
  { label: 'Telegram', href: EXTERNAL_LINKS.telegram, icon: SiTelegram },
  { label: 'Instagram', href: EXTERNAL_LINKS.instagram, icon: SiInstagram },
  { label: 'Facebook', href: EXTERNAL_LINKS.facebook, icon: SiFacebook },
  { label: 'Strava', href: EXTERNAL_LINKS.strava, icon: SiStrava },
]

export function Footer() {
  const t = useT()

  return (
    <footer className="bg-ink text-on-ink-muted">
      <div className="page-container flex flex-wrap justify-between gap-12 pt-14 pb-8">
        <div className="flex flex-[1_1_280px] flex-col gap-[18px]">
          <Logo variant="white" className="h-11 self-start" />
          <p className="max-w-xs text-[15px] leading-relaxed">
            {t.footer.about}
          </p>
        </div>

        <FooterColumn title="ProRun">
          <Link to={ROUTES.about} className={LINK_CLASS}>{t.nav.about}</Link>
          <Link to={ROUTES.home} className={LINK_CLASS}>{t.nav.events}</Link>
          <Link to={ROUTES.clubs} className={LINK_CLASS}>{t.nav.clubs}</Link>
          <Link to={ROUTES.news} className={LINK_CLASS}>{t.footer.newsAndPromos}</Link>
        </FooterColumn>

        <FooterColumn title={t.footer.partnership}>
          <Link to={`${ROUTES.about}#aloqa`} className={LINK_CLASS}>{t.footer.becomeSponsor}</Link>
          <Link to={`${ROUTES.about}#aloqa`} className={LINK_CLASS}>{t.footer.becomeVolunteer}</Link>
          <Link to={`${ROUTES.about}#aloqa`} className={LINK_CLASS}>{t.footer.contacts}</Link>
        </FooterColumn>

        <FooterColumn title={t.footer.contact}>
          <a href={EXTERNAL_LINKS.email} className={LINK_CLASS}>info@prorun.uz</a>
          <a href={EXTERNAL_LINKS.phone} className={LINK_CLASS}>+998 98 999 00 66</a>
          <div className="flex gap-2 pt-1">
            {SOCIALS.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="flex size-11 items-center justify-center rounded-md border border-ink-border text-on-ink hover:text-white"
              >
                <Icon className="size-[18px]" aria-hidden />
              </a>
            ))}
          </div>
        </FooterColumn>
      </div>

      <div className="page-container flex flex-wrap justify-between gap-3 border-t border-ink-divider pt-5 pb-7 text-sm">
        <span>© 2017–{CURRENT_YEAR} ProRun</span>
        <span>{t.footer.address}</span>
      </div>
    </footer>
  )
}

function FooterColumn({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-3">
      <span className="font-bold text-white">{title}</span>
      {children}
    </div>
  )
}

import { Share, SquarePlus, X } from 'lucide-react'
import { useT } from '@/shared/i18n/useT'
import { useInstallPrompt } from '@/shared/lib/installPrompt'
import { Button } from '@/shared/ui/button'
import { Text } from '@/shared/ui/typography'

/**
 * Mobil'da "ilovani o'rnatish" taklifi. Android — tizim oynasi; iOS'da API yo'q,
 * shuning uchun Safari'dagi "Ulashish → Bosh ekranga qo'shish" qadamlari ko'rsatiladi.
 */
export function InstallAppBanner() {
  const t = useT()
  const { mode, install, dismiss } = useInstallPrompt()

  if (mode === 'none') return null

  return (
    <div className="page-container pt-4 lg:hidden">
      <section aria-label={t.install.title} className="flex items-start gap-3 rounded-card border bg-card p-4">
        <img src="/pwa-192x192.png" alt="" width={48} height={48} className="size-12 shrink-0 rounded-xl" />

        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <Text as="p" className="font-bold">{t.install.title}</Text>
          {mode === 'prompt' ? (
            <>
              <Text variant="sm" tone="muted">{t.install.description}</Text>
              <Button size="sm" className="mt-2 self-start" onClick={() => void install()}>
                {t.install.action}
              </Button>
            </>
          ) : (
            <>
              <ol className="mt-1 flex flex-col gap-1.5">
                <IosStep icon={Share} text={t.install.iosShare} />
                <IosStep icon={SquarePlus} text={t.install.iosAdd} />
              </ol>
              {/* iOS bosh ekran ilovasi Safari'ning localStorage'ini (tokenlarni) ko'rmaydi */}
              <Text variant="caption" tone="muted" className="mt-1">{t.install.iosLoginNote}</Text>
            </>
          )}
        </div>

        <Button variant="ghost" size="icon" className="-mt-2 -mr-2" aria-label={t.common.close} onClick={dismiss}>
          <X aria-hidden />
        </Button>
      </section>
    </div>
  )
}

function IosStep({ icon: Icon, text }: { icon: typeof Share; text: string }) {
  return (
    <li className="flex items-center gap-2">
      <Icon className="size-[18px] shrink-0 text-primary" aria-hidden />
      <Text as="span" variant="sm" tone="muted">{text}</Text>
    </li>
  )
}

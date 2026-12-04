import { Download, Link2, Moon, Share2, Sun } from 'lucide-react'
import { useMemo, useState } from 'react'
import { SiInstagram } from 'react-icons/si'
import { toast } from 'sonner'
import { useCompetitionStory } from '@/modules/competition/queries'
import type { StoryContent, StoryTheme } from '@/modules/competition/story'
import type { CompetitionDetail } from '@/modules/competition/types'
import { ROUTES } from '@/shared/config/routes'
import { useT } from '@/shared/i18n/useT'
import { downloadFile } from '@/shared/lib/download'
import { formatDate } from '@/shared/lib/format'
import { cn } from '@/shared/lib/utils'
import { Button } from '@/shared/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/shared/ui/dialog'
import { Skeleton } from '@/shared/ui/skeleton'
import { Tabs, TabsList, TabsTrigger } from '@/shared/ui/tabs'
import { Text } from '@/shared/ui/typography'

interface ShareStoryButtonProps {
  competition: CompetitionDetail
  coverUrl: string | undefined
}

/** "Ulashish" tugmasi: musobaqa uchun Instagram story rasmini tayyorlaydi, koʻrsatadi va ulashadi */
export function ShareStoryButton({ competition, coverUrl }: ShareStoryButtonProps) {
  const t = useT()
  const text = t.competition.share
  const [open, setOpen] = useState(false)
  const [theme, setTheme] = useState<StoryTheme>('dark')

  const path = ROUTES.competition(competition.id)
  const link = `${window.location.origin}${path}`
  const title = competition.title ?? t.common.competition
  const distances = competition.competition_maps.map((map) => map.title).filter((title): title is string => Boolean(title))
  const content: StoryContent = {
    theme,
    title,
    status: text.status[competition.status],
    date: competition.period ?? (competition.start_date ? formatDate(competition.start_date) : null),
    distances: distances.length > 0 ? distances : competition.distance ? [competition.distance] : [],
    cta: text.cta[competition.status],
    url: `${window.location.host}${path}`,
    tagline: t.meta.tagline,
    coverUrl,
  }

  const story = useCompetitionStory(content, open)
  const previewUrl = story.data?.url
  // Mavzu almashayotganda eski rasm koʻrinib turadi, lekin uni ulashib/yuklab boʻlmaydi
  const ready = Boolean(story.data) && !story.isPlaceholderData
  const blob = story.data?.blob
  const file = useMemo(
    () => (blob ? new File([blob], `prorun-story-${competition.id}.png`, { type: 'image/png' }) : null),
    [blob, competition.id],
  )
  // Fayl ulashish faqat mobil brauzerlarda bor (iOS Safari, Android Chrome) — Instagram shu oynada chiqadi
  const canShareFile = file !== null && typeof navigator.canShare === 'function' && navigator.canShare({ files: [file] })

  const copyLink = (notify: boolean) =>
    navigator.clipboard
      .writeText(link)
      .then(() => notify && toast.success(text.linkCopied))
      .catch(() => undefined)

  const shareToStories = () => {
    if (!file || !ready) return
    // Havola stikeriga qoʻyish uchun. share() ni await'siz chaqiramiz — iOS foydalanuvchi bosishini yoʻqotmasin
    void copyLink(false)
    // Faqat fayl: matn/url qoʻshilsa, baʼzi telefonlarda Instagram roʻyxatdan tushib qoladi
    navigator.share({ files: [file] }).catch((error: unknown) => {
      if (error instanceof DOMException && error.name === 'AbortError') return
      toast.error(text.shareError)
    })
  }

  const download = () => {
    if (previewUrl && ready) void downloadFile(previewUrl, `prorun-story-${competition.id}.png`)
  }

  return (
    <>
      <Button variant="outline" className="shrink-0" onClick={() => setOpen(true)}>
        <Share2 aria-hidden /> {text.button}
      </Button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-h-[calc(100dvh-2rem)] overflow-y-auto rounded-card sm:max-w-md">
          <DialogHeader>
            <DialogTitle>{text.title}</DialogTitle>
            <DialogDescription>{text.description}</DialogDescription>
          </DialogHeader>

          <Tabs value={theme} onValueChange={(value) => setTheme(value === 'light' ? 'light' : 'dark')} className="items-center">
            <TabsList variant="segment" aria-label={text.theme}>
              <TabsTrigger value="dark">
                <Moon aria-hidden /> {text.themes.dark}
              </TabsTrigger>
              <TabsTrigger value="light">
                <Sun aria-hidden /> {text.themes.light}
              </TabsTrigger>
            </TabsList>
          </Tabs>

          <div className="mx-auto aspect-[9/16] h-[min(56dvh,520px)] overflow-hidden rounded-xl border bg-muted">
            {previewUrl ? (
              <img
                src={previewUrl}
                alt={text.previewAlt(title)}
                className={cn('size-full object-cover transition-opacity', !ready && 'opacity-60')}
              />
            ) : story.isError ? (
              <div className="grid size-full place-items-center p-4">
                <Text variant="sm" tone="muted" className="text-center">
                  {text.renderError}
                </Text>
              </div>
            ) : (
              <Skeleton className="size-full rounded-none" />
            )}
          </div>

          <Text variant="caption" tone="muted">
            {canShareFile ? text.linkHint : text.desktopHint}
          </Text>

          <div className="flex flex-col gap-2.5">
            {canShareFile && (
              <Button size="lg" disabled={!ready} onClick={shareToStories}>
                <SiInstagram aria-hidden /> {text.toStories}
              </Button>
            )}
            <div className="grid gap-2.5 sm:grid-cols-2">
              <Button variant={canShareFile ? 'outline' : 'default'} disabled={!ready} onClick={download}>
                <Download aria-hidden /> {text.download}
              </Button>
              <Button variant="outline" onClick={() => void copyLink(true)}>
                <Link2 aria-hidden /> {text.copyLink}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}

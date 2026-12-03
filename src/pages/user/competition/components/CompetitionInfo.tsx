import { CalendarDays, Download, ExternalLink, MapPin, Play, Route, Timer, Users, type LucideIcon } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import type { CompetitionDetail } from '@/modules/competition/types'
import { ImageLightbox, type LightboxImage } from '@/shared/components/ImageLightbox'
import { RichText } from '@/shared/components/RichText'
import { useT } from '@/shared/i18n/useT'
import { formatDate, formatNumber } from '@/shared/lib/format'
import { mediaUrl } from '@/shared/lib/media'
import { youtubeEmbedUrl, youtubeVideoId } from '@/shared/lib/youtube'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/shared/ui/accordion'
import { Button } from '@/shared/ui/button'
import { Card } from '@/shared/ui/card'
import { Heading, Text } from '@/shared/ui/typography'

/** Musobaqa haqida asosiy ma'lumotlar: faktlar, tavsif, masofalar, FAQ, hamkorlar */
export function CompetitionInfo({ competition }: { competition: CompetitionDetail }) {
  const t = useT()
  const text = t.competition.info
  const [mapIndex, setMapIndex] = useState<number | null>(null)
  const [photoIndex, setPhotoIndex] = useState<number | null>(null)
  const facts = [
    { icon: CalendarDays, label: text.date, value: competition.period },
    { icon: Route, label: text.distances, value: competition.distance },
    { icon: Users, label: text.membersLimit, value: competition.members ? formatNumber(competition.members) : null },
    { icon: Timer, label: text.timeLimit, value: competition.limit },
  ].filter((fact): fact is { icon: LucideIcon; label: string; value: string } => Boolean(fact.value))

  const places = [
    { label: text.start, date: competition.start_date, time: null, address: competition.start_address, href: competition.start_location },
    {
      label: text.packPickup,
      date: competition.date_release_packs,
      time: competition.period_release_packs,
      address: competition.address_release_packs,
      href: competition.location_release_packs,
    },
  ].filter((place) => place.address || place.href)

  const documents = [
    { label: text.regulation, href: mediaUrl(competition.regulation) },
    { label: text.offer, href: mediaUrl(competition.offer) },
    { label: text.document, href: mediaUrl(competition.file) },
    { label: text.more, href: competition.link },
  ].filter((doc): doc is { label: string; href: string } => Boolean(doc.href))

  const youtubeId = youtubeVideoId(competition.youtube)
  // ID ajratib boʻlmagan havola (masalan, kanal sahifasi) — eskicha tugma boʻlib qoladi
  const youtubeLink = competition.youtube && !youtubeId ? competition.youtube : null

  const mapImages = competition.competition_maps
    .map((map) => ({ id: map.id, src: mediaUrl(map.maps), alt: text.mapAlt(map.title ?? '') }))
    .filter((image): image is LightboxImage & { id: number } => Boolean(image.src))
  const photos = competition.history_images
    .map((image) => ({ id: image.id, src: mediaUrl(image.image ?? image.image_url), alt: '' }))
    .filter((image): image is LightboxImage & { id: number } => Boolean(image.src))

  return (
    <>
      {facts.length > 0 && (
        // 2 ustunli toʻr: toq sonda oxirgi kartochka butun qatorni egallaydi — boʻsh katak qolmaydi
        <dl className="grid gap-3 sm:grid-cols-2">
          {facts.map(({ icon: Icon, label, value }) => (
            <div key={label} className="flex min-w-0 items-center gap-4 rounded-xl border bg-card p-4 sm:last:odd:col-span-2">
              <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-secondary text-primary">
                <Icon className="size-6" aria-hidden />
              </span>
              <div className="flex min-w-0 flex-col gap-0.5">
                <dt className="text-sm text-muted-foreground">{label}</dt>
                <dd className="text-base leading-snug font-bold break-words">{value}</dd>
              </div>
            </div>
          ))}
        </dl>
      )}

      {places.length > 0 && (
        <InfoSection title={text.startAndPacks}>
          <div className="grid gap-3 sm:grid-cols-2">
            {places.map((place) => (
              <div key={place.label} className="flex flex-col gap-1.5 rounded-xl border px-[18px] py-4">
                <Text variant="caption" tone="muted">
                  {place.label}
                </Text>
                {(place.date || place.time) && (
                  <span className="font-bold">{[place.date && formatDate(place.date), place.time].filter(Boolean).join(' · ')}</span>
                )}
                {place.address && <Text variant="sm" tone="body">{place.address}</Text>}
                {place.href && (
                  <a href={place.href} target="_blank" rel="noreferrer" className="mt-1 inline-flex items-center gap-1.5 text-[15px] font-semibold">
                    <MapPin className="size-4" aria-hidden /> {text.viewOnMap}
                  </a>
                )}
              </div>
            ))}
          </div>
        </InfoSection>
      )}

      {competition.competition_maps.length > 0 && (
        <InfoSection title={text.distances}>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {competition.competition_maps.map((map) => (
              <div key={map.id} className="flex flex-col overflow-hidden rounded-xl border">
                {map.maps && (
                  <button
                    type="button"
                    className="block h-36 cursor-zoom-in bg-muted"
                    aria-label={t.common.openImage}
                    onClick={() => setMapIndex(mapImages.findIndex((image) => image.id === map.id))}
                  >
                    <img src={mediaUrl(map.maps)} alt={text.mapAlt(map.title ?? '')} loading="lazy" className="size-full object-cover" />
                  </button>
                )}
                <span className="p-[18px] text-[26px] font-extrabold text-primary">{map.title}</span>
              </div>
            ))}
          </div>
          <ImageLightbox images={mapImages} index={mapIndex} onIndexChange={setMapIndex} />
        </InfoSection>
      )}

      {competition.competition_texts.length > 0 && (
        <InfoSection title={text.faq}>
          <Accordion type="single" collapsible defaultValue={String(competition.competition_texts[0].id)}>
            {competition.competition_texts.map((text) => (
              <AccordionItem key={text.id} value={String(text.id)}>
                <AccordionTrigger className="py-4 text-base font-semibold hover:no-underline">{text.title}</AccordionTrigger>
                <AccordionContent className="text-[15px] text-muted-foreground">
                  <RichText content={text.description} />
                  {text.link && (
                    <a href={text.link} target="_blank" rel="noreferrer" className="mt-2 flex items-center gap-1.5 font-semibold">
                      {text.link} <ExternalLink className="size-4" aria-hidden />
                    </a>
                  )}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </InfoSection>
      )}

      {youtubeId && (
        <InfoSection title={text.video}>
          <div className="aspect-video overflow-hidden rounded-xl bg-ink">
            <iframe
              src={youtubeEmbedUrl(youtubeId)}
              title={`${text.video}: ${competition.title ?? ''}`}
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
              className="size-full"
            />
          </div>
        </InfoSection>
      )}

      {(documents.length > 0 || youtubeLink) && (
        <InfoSection title={text.docsAndMedia}>
          <div className="flex flex-wrap gap-2.5">
            {documents.map((doc) => (
              <Button key={doc.label} asChild variant="outline">
                <a href={doc.href} target="_blank" rel="noreferrer">
                  <Download aria-hidden /> {doc.label}
                </a>
              </Button>
            ))}
            {youtubeLink && (
              <Button asChild variant="outline">
                <a href={youtubeLink} target="_blank" rel="noreferrer">
                  <Play aria-hidden /> {text.video}
                </a>
              </Button>
            )}
          </div>
        </InfoSection>
      )}

      {competition.history_images.length > 1 && (
        <InfoSection title={text.photos}>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
            {photos.map((image, index) => (
              <button
                key={image.id}
                type="button"
                className="cursor-zoom-in overflow-hidden rounded-xl"
                aria-label={t.common.openImage}
                onClick={() => setPhotoIndex(index)}
              >
                <img src={image.src} alt="" loading="lazy" className="aspect-[4/3] w-full object-cover" />
              </button>
            ))}
          </div>
          <ImageLightbox images={photos} index={photoIndex} onIndexChange={setPhotoIndex} />
        </InfoSection>
      )}

      {competition.partners.length > 0 && (
        <InfoSection title={text.partners}>
          <div className="flex flex-wrap items-center gap-6">
            {competition.partners.map((partner) =>
              partner.logo ? (
                <img key={partner.id} src={mediaUrl(partner.logo)} alt={partner.name ?? ''} loading="lazy" className="h-12 w-auto object-contain" />
              ) : (
                <span key={partner.id} className="font-semibold">
                  {partner.name}
                </span>
              ),
            )}
          </div>
        </InfoSection>
      )}

      {/* Uzun matnlar — eng oxirida, amaliy maʼlumotlarni pastga surib yubormasligi uchun */}
      {competition.about && (
        <InfoSection title={text.about}>
          <RichText content={competition.about} className="text-body" />
        </InfoSection>
      )}

      {competition.details && (
        <InfoSection title={text.important}>
          <RichText content={competition.details} className="text-body" />
        </InfoSection>
      )}
    </>
  )
}

function InfoSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Card className="gap-4 p-5 sm:p-7">
      <Heading as="h2" variant="h3">
        {title}
      </Heading>
      {children}
    </Card>
  )
}

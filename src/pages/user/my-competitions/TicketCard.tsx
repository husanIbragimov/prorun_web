import { QrCode } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useParticipantQr } from '@/modules/competition/queries'
import type { FutureCompetition } from '@/modules/competition/types'
import { ROUTES } from '@/shared/config/routes'
import { useT } from '@/shared/i18n/useT'
import { mediaUrl } from '@/shared/lib/media'
import { Badge } from '@/shared/ui/badge'
import { Button } from '@/shared/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/shared/ui/dialog'
import { Skeleton } from '@/shared/ui/skeleton'
import { Heading } from '@/shared/ui/typography'

/** Faol musobaqa chiptasi: QR-kod va tafsilotlarga havola */
export function TicketCard({ competition }: { competition: FutureCompetition }) {
  const [qrOpen, setQrOpen] = useState(false)
  const t = useT()
  const text = t.myCompetitions.ticket

  return (
    <article className="overflow-hidden rounded-card border bg-card">
      <div className="relative h-36 bg-muted">
        {competition.image && <img src={mediaUrl(competition.image)} alt="" className="size-full object-cover" />}
        <Badge variant="solid" className="absolute top-3 left-3">
          {text.registered}
        </Badge>
      </div>
      <div className="flex flex-col gap-3.5 p-5">
        <Heading as="h3" variant="title" className="text-lg">
          {competition.title}
        </Heading>
        <dl className="grid grid-cols-2 gap-3">
          <TicketFact label={text.date} value={competition.period} />
          <TicketFact label={text.distance} value={competition.last_distance} />
        </dl>
        <div className="flex gap-2.5">
          <Button className="flex-1" onClick={() => setQrOpen(true)}>
            <QrCode aria-hidden /> {text.qr}
          </Button>
          <Button asChild variant="outline" className="flex-1">
            <Link to={ROUTES.competition(competition.id)}>{t.common.details}</Link>
          </Button>
        </div>
      </div>

      <Dialog open={qrOpen} onOpenChange={setQrOpen}>
        <DialogContent className="rounded-card sm:max-w-sm">
          <DialogHeader>
            <DialogTitle>{text.qr}</DialogTitle>
            <DialogDescription>{text.qrDescription}</DialogDescription>
          </DialogHeader>
          <QrImage competitionId={competition.id} enabled={qrOpen} />
        </DialogContent>
      </Dialog>
    </article>
  )
}

function TicketFact({ label, value }: { label: string; value: string | null }) {
  return (
    <div className="flex flex-col-reverse">
      <dt className="text-[13px] text-muted-foreground">{label}</dt>
      <dd className="font-bold">{value || '—'}</dd>
    </div>
  )
}

function QrImage({ competitionId, enabled }: { competitionId: number; enabled: boolean }) {
  const { data, isPending, isError } = useParticipantQr(competitionId, enabled)
  const text = useT().myCompetitions.ticket

  if (isPending) return <Skeleton className="mx-auto aspect-square w-full max-w-64 rounded-xl" />
  if (isError || !data.qr_code) return <p className="text-center text-sm text-muted-foreground">{text.qrError}</p>
  return <img src={mediaUrl(data.qr_code)} alt={text.qrAlt} className="mx-auto aspect-square w-full max-w-64" />
}

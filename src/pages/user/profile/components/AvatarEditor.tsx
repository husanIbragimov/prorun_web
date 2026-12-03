import { useRef, useState, type ChangeEvent, type FocusEvent, type KeyboardEvent } from 'react'
import { Camera, Download, ImageUp, LoaderCircle, Trash2 } from 'lucide-react'
import { toast } from 'sonner'
import { useUpdateProfile } from '@/modules/account/queries'
import { MAX_AVATAR_MB, type Profile } from '@/modules/account/types'
import { UserAvatar } from '@/shared/components/UserAvatar'
import { useT } from '@/shared/i18n/useT'
import { downloadFile } from '@/shared/lib/download'
import { mediaUrl } from '@/shared/lib/media'
import { cn } from '@/shared/lib/utils'
import { Button } from '@/shared/ui/button'

interface AvatarEditorProps {
  user: Profile
  name: string
  className?: string
}

/** Avatar ustiga bosilganda tepasida yuklash / saqlab olish / o'chirish tugmalari chiqadi */
export function AvatarEditor({ user, name, className }: AvatarEditorProps) {
  const t = useT()
  const text = t.profile.photo
  const update = useUpdateProfile(user.phone_number)
  const inputRef = useRef<HTMLInputElement>(null)
  const [open, setOpen] = useState(false)
  const avatarUrl = mediaUrl(user.avatar)

  // Fayl tanlanishi bilan serverga yuboriladi — alohida tasdiqlash yo'q
  const pickFile = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    // Xuddi shu faylni qayta tanlash ham onChange chaqirishi uchun
    event.target.value = ''
    if (!file) return
    if (file.size > MAX_AVATAR_MB * 1024 * 1024) {
      toast.error(text.tooBig(MAX_AVATAR_MB))
      return
    }
    update.mutate(
      { avatar: file },
      {
        onSuccess: () => {
          setOpen(false)
          toast.success(text.saved)
        },
        onError: (error) => toast.error(error.message),
      },
    )
  }

  const download = () => {
    if (!avatarUrl) return
    const extension = new URL(avatarUrl).pathname.split('.').pop() ?? 'jpg'
    void downloadFile(avatarUrl, `${name || 'avatar'}.${extension}`)
  }

  const remove = () => {
    update.mutate(
      { avatar: '' },
      {
        onSuccess: () => {
          setOpen(false)
          toast.success(text.deleted)
        },
        onError: (error) => toast.error(error.message),
      },
    )
  }

  // Tashqariga bosilganda yoki Esc — yopiladi
  const handleBlur = (event: FocusEvent<HTMLDivElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
  }
  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape') setOpen(false)
  }

  return (
    <div className={cn('relative shrink-0', className)} onBlur={handleBlur} onKeyDown={handleKeyDown}>
      <button
        type="button"
        aria-label={text.edit}
        aria-expanded={open}
        title={text.edit}
        onClick={() => setOpen((value) => !value)}
        className="group relative block rounded-full focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
      >
        <UserAvatar src={user.avatar} name={name} className="size-28 border-[5px] border-white text-3xl md:size-32" />
        <span
          className={cn(
            'absolute inset-[5px] flex items-center justify-center rounded-full bg-ink/45 text-on-ink opacity-0 transition-opacity',
            'group-hover:opacity-100 group-focus-visible:opacity-100',
            (open || update.isPending) && 'opacity-100',
          )}
        >
          {update.isPending ? <LoaderCircle aria-hidden className="size-7 animate-spin" /> : <Camera aria-hidden className="size-7" />}
        </span>
      </button>

      <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={pickFile} />

      {open && (
        <div className="absolute bottom-full left-1/2 z-10 flex -translate-x-1/2 translate-y-2 gap-1 rounded-full border bg-card p-1">
          <Button
            variant="ghost"
            size="icon"
            className="rounded-full"
            aria-label={text.upload}
            title={text.upload}
            disabled={update.isPending}
            onClick={() => inputRef.current?.click()}
          >
            <ImageUp aria-hidden />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="rounded-full"
            aria-label={text.download}
            title={text.download}
            disabled={!avatarUrl || update.isPending}
            onClick={download}
          >
            <Download aria-hidden />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="rounded-full text-destructive hover:text-destructive"
            aria-label={text.delete}
            title={text.delete}
            disabled={!avatarUrl || update.isPending}
            onClick={remove}
          >
            <Trash2 aria-hidden />
          </Button>
        </div>
      )}
    </div>
  )
}

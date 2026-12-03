import { initials } from '@/shared/lib/format'
import { mediaUrl } from '@/shared/lib/media'
import { cn } from '@/shared/lib/utils'
import { Avatar, AvatarFallback, AvatarImage } from '@/shared/ui/avatar'

interface UserAvatarProps {
  src?: string | null
  name?: string | null
  /** O'lcham va qo'shimcha stil: `size-9`, `size-32 border-[5px] border-white` */
  className?: string
}

/** Rasm bo'lmasa yoki yuklanmasa — ism bosh harflari yashil fonda */
export function UserAvatar({ src, name, className }: UserAvatarProps) {
  return (
    <Avatar className={cn('size-9', className)}>
      <AvatarImage src={mediaUrl(src)} alt={name ?? ''} className="object-cover" />
      <AvatarFallback className="bg-secondary font-bold text-secondary-foreground">{initials(name)}</AvatarFallback>
    </Avatar>
  )
}

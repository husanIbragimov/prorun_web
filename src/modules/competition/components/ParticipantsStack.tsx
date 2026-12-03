import { UserAvatar } from '@/shared/components/UserAvatar'

/** Ishtirokchilar avatarlari ustma-ust (maksimal 4 ta) */
export function ParticipantsStack({ avatars }: { avatars: string[] }) {
  const visible = avatars.filter(Boolean).slice(0, 4)
  if (visible.length === 0) return <span />

  return (
    <div className="flex -space-x-2" aria-hidden>
      {visible.map((avatar) => (
        <UserAvatar key={avatar} src={avatar} className="size-7 border-2 border-white" />
      ))}
    </div>
  )
}

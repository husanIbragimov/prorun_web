import { useEffect } from 'react'
import { useT } from '@/shared/i18n/useT'

const SUFFIX = 'ProRun'

export function useDocumentTitle(title?: string | null) {
  const { tagline } = useT().meta
  useEffect(() => {
    document.title = title ? `${title} — ${SUFFIX}` : `${SUFFIX} — ${tagline}`
  }, [title, tagline])
}

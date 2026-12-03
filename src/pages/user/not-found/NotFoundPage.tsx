import { MapPinOff } from 'lucide-react'
import { Link } from 'react-router-dom'
import { EmptyState } from '@/shared/components/EmptyState'
import { ROUTES } from '@/shared/config/routes'
import { useDocumentTitle } from '@/shared/lib/useDocumentTitle'
import { useT } from '@/shared/i18n/useT'
import { Button } from '@/shared/ui/button'

export default function NotFoundPage() {
  const { notFound } = useT()
  useDocumentTitle(notFound.title)
  return (
    <div className="page-container py-16">
      <EmptyState
        icon={MapPinOff}
        title={notFound.title}
        description={notFound.description}
        action={
          <Button asChild>
            <Link to={ROUTES.home}>{notFound.home}</Link>
          </Button>
        }
      />
    </div>
  )
}

import { LatestNews } from '@/modules/news/components/LatestNews'
import { useDocumentTitle } from '@/shared/lib/useDocumentTitle'
import { CurrentCompetitions } from './sections/CurrentCompetitions'
import { HeroSection } from './sections/HeroSection'
import { RegistrationSteps } from './sections/RegistrationSteps'
import { ResultsSection } from './sections/ResultsSection'
import { TelegramBanner } from './sections/TelegramBanner'

export default function HomePage() {
  useDocumentTitle(null)

  return (
    <div className="flex flex-col gap-[72px] pb-24 max-md:gap-12">
      <div className="flex flex-col gap-5">
        <HeroSection />
        <RegistrationSteps />
      </div>
      <CurrentCompetitions />
      <ResultsSection />
      <TelegramBanner />
      <LatestNews className="page-container" />
    </div>
  )
}

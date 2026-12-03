import { Check, Globe } from 'lucide-react'
import { LANGUAGE_NAMES, LANGUAGES, setLanguage } from '@/shared/i18n/language'
import { useLanguage, useT } from '@/shared/i18n/useT'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/shared/ui/dropdown-menu'

/** Header'dagi til tanlash: UZ / RU / EN */
export function LanguageSwitcher() {
  const language = useLanguage()
  const t = useT()

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label={t.language.switch}
        className="flex h-11 items-center gap-1.5 rounded-full px-3 text-sm font-semibold text-body uppercase outline-none hover:bg-muted hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/40"
      >
        <Globe className="size-[18px]" aria-hidden />
        {language}
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-44 rounded-xl p-1.5">
        {LANGUAGES.map((option) => (
          <DropdownMenuItem key={option} lang={option} onSelect={() => setLanguage(option)} className="justify-between">
            {LANGUAGE_NAMES[option]}
            {option === language && <Check className="text-primary" aria-hidden />}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

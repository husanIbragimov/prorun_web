import { Check, ChevronDown } from 'lucide-react'
import { useState } from 'react'
import { useT } from '@/shared/i18n/useT'
import { cn } from '@/shared/lib/utils'
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@/shared/ui/command'
import { Popover, PopoverContent, PopoverTrigger } from '@/shared/ui/popover'
import type { Country } from '../types'

interface CountryComboboxProps {
  /** Forma maydoni nomi — tanlangan `id` yashirin input orqali FormData'ga tushadi */
  name: string
  countries: Country[]
  defaultValue?: number
  /** FormField'dan: `id`, `aria-invalid`, `aria-describedby` */
  id?: string
  'aria-invalid'?: boolean
  'aria-describedby'?: string
}

/** 240 ta mamlakatdan qidirib tanlash: harf yozilganda mos kelganlari qoladi, boshidan mos kelgani — tepada */
export function CountryCombobox({ name, countries, defaultValue, ...triggerProps }: CountryComboboxProps) {
  const t = useT()
  const [open, setOpen] = useState(false)
  const [value, setValue] = useState(defaultValue)
  const selected = countries.find((country) => country.id === value)

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          type="button"
          role="combobox"
          aria-expanded={open}
          {...triggerProps}
          className={cn(
            'flex h-12 w-full items-center justify-between gap-2 rounded-lg border border-input bg-card px-3.5 text-left text-base transition-[color,box-shadow] outline-none',
            'focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 aria-invalid:border-destructive',
            !selected && 'text-muted-foreground',
          )}
        >
          <span className="truncate">{selected?.name ?? t.common.choose}</span>
          <ChevronDown className="size-4 shrink-0 text-subtle" aria-hidden />
        </button>
      </PopoverTrigger>
      <PopoverContent align="start" className="w-(--radix-popover-trigger-width) min-w-[240px] p-0">
        <Command filter={rankCountry}>
          <CommandInput placeholder={t.form.countrySearch} />
          <CommandList>
            <CommandEmpty>{t.form.countryNotFound}</CommandEmpty>
            <CommandGroup>
              {countries.map((country) => (
                <CommandItem
                  key={country.id}
                  value={String(country.id)}
                  keywords={[country.name ?? '']}
                  onSelect={() => {
                    setValue(country.id)
                    setOpen(false)
                  }}
                >
                  <span className="flex-1 truncate">{country.name}</span>
                  <Check className={cn('text-primary', country.id === value ? 'opacity-100' : 'opacity-0')} aria-hidden />
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
      <input type="hidden" name={name} value={value ?? ''} />
    </Popover>
  )
}

/** cmdk'ning noaniq (fuzzy) qidiruvi o'rniga: nom shu harflar bilan boshlansa — 2, ichida bo'lsa — 1, yo'q — 0 */
function rankCountry(_value: string, search: string, keywords?: string[]) {
  const query = search.trim().toLowerCase()
  const label = (keywords?.[0] ?? '').toLowerCase()
  if (!query) return 1
  if (label.startsWith(query)) return 2
  return label.includes(query) ? 1 : 0
}

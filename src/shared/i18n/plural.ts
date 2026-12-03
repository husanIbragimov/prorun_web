const ruRules = new Intl.PluralRules('ru')

/** Rus tilidagi ko'plik: 1 участник, 2 участника, 5 участников */
export function pluralRu(count: number, one: string, few: string, many: string): string {
  const rule = ruRules.select(count)
  if (rule === 'one') return one
  if (rule === 'few' || rule === 'other') return few
  return many
}

/** Ingliz tili: 1 participant, 2 participants */
export function pluralEn(count: number, one: string, other: string): string {
  return count === 1 ? one : other
}

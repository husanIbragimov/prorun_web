/** "901234567", "+998 90 123-45-67" → "90 123 45 67" (kod "998" tashlab yuboriladi) */
export function formatUzPhone(value: string): string {
  let digits = value.replace(/\D/g, '')
  if (digits.length > 9 && digits.startsWith('998')) digits = digits.slice(3)
  digits = digits.slice(0, 9)
  return [digits.slice(0, 2), digits.slice(2, 5), digits.slice(5, 7), digits.slice(7, 9)].filter(Boolean).join(' ')
}

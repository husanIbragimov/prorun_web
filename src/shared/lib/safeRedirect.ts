/** `?next=` faqat sayt ichidagi yo'l bo'lsa qabul qilinadi (open redirect'dan himoya) */
export function safeRedirect(value: string | null, fallback: string): string {
  return value && value.startsWith('/') && !value.startsWith('//') ? value : fallback
}

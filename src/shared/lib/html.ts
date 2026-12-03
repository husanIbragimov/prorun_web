import DOMPurify from 'dompurify'

/** Backend matni CKEditor'dan HTML bo'lib kelishi ham, oddiy matn bo'lishi ham mumkin */
export function isHtml(value: string): boolean {
  return /<\/?[a-z][\s\S]*>/i.test(value)
}

/** Admin kiritgan HTML — skript va hodisa atributlaridan tozalanadi */
export function sanitizeHtml(value: string): string {
  return DOMPurify.sanitize(value, { USE_PROFILES: { html: true }, FORBID_TAGS: ['style', 'form', 'input', 'button'] })
}

/** Kartochkadagi qisqa matn uchun: teglar olib tashlanadi, bo'shliqlar bittaga keltiriladi */
export function htmlToText(value: string | null | undefined): string {
  if (!value) return ''
  if (!isHtml(value)) return value
  const doc = new DOMParser().parseFromString(sanitizeHtml(value), 'text/html')
  return (doc.body.textContent ?? '').replace(/\s+/g, ' ').trim()
}

/** Obyektni multipart/form-data ga aylantiradi. null/undefined qiymatlar tashlab ketiladi. */
export function toFormData(values: Record<string, unknown>): FormData {
  const form = new FormData()
  for (const [key, value] of Object.entries(values)) {
    if (value === undefined || value === null) continue
    form.append(key, value instanceof Blob ? value : String(value))
  }
  return form
}

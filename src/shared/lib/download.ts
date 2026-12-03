/**
 * Faylni qurilmaga yuklab oladi. Boshqa domendagi faylga `<a download>` ishlamaydi, shuning uchun avval blob olinadi.
 * CORS ruxsat bermasa — fayl yangi oynada ochiladi (u yerdan saqlash mumkin).
 */
export async function downloadFile(url: string, fileName: string): Promise<void> {
  try {
    const response = await fetch(url)
    if (!response.ok) throw new Error(String(response.status))
    const blobUrl = URL.createObjectURL(await response.blob())
    const link = document.createElement('a')
    link.href = blobUrl
    link.download = fileName
    link.click()
    // Yuklab olish boshlangandan keyin bo'shatiladi
    setTimeout(() => URL.revokeObjectURL(blobUrl), 1000)
  } catch {
    window.open(url, '_blank', 'noopener')
  }
}

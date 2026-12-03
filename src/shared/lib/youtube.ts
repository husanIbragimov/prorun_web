const YOUTUBE_ID = /^[\w-]{11}$/

/** YouTube havolasidan video ID ni ajratadi: watch?v=, youtu.be/, shorts/, embed/, live/. Topilmasa — null */
export function youtubeVideoId(url: string | null | undefined): string | null {
  if (!url) return null
  let parsed: URL
  try {
    parsed = new URL(url.trim())
  } catch {
    return null
  }
  const host = parsed.hostname.replace(/^(www\.|m\.|music\.)/, '')
  let id: string | null = null
  if (host === 'youtu.be') id = parsed.pathname.split('/')[1] ?? null
  else if (host === 'youtube.com' || host === 'youtube-nocookie.com') {
    const [section, value] = parsed.pathname.split('/').slice(1)
    id = section === 'watch' ? parsed.searchParams.get('v') : ['embed', 'shorts', 'live', 'v'].includes(section) ? (value ?? null) : null
  }
  return id && YOUTUBE_ID.test(id) ? id : null
}

/** Sahifa ichida koʻrsatish uchun embed manzili. nocookie — foydalanuvchi play bosmaguncha kuzatuv cookie yoʻq */
export function youtubeEmbedUrl(id: string): string {
  return `https://www.youtube-nocookie.com/embed/${id}?rel=0`
}

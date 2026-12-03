/**
 * Barcha marshrutlar shu yerda. Komponentlarda yo'lni qo'lda yozmang — `ROUTES` dan oling.
 */
export const ROUTES = {
  home: '/',
  competition: (id: number | string) => `/competitions/${id}`,
  resultsList: '/results',
  results: (id: number | string) => `/results/${id}`,
  myCompetitions: '/my-competitions',
  clubs: '/clubs',
  competitions: '/competitions',
  news: '/news',
  newsDetail: (id: number | string) => `/news/${id}`,
  about: '/about',

  profile: '/profile',
  medals: '/profile/medals',
  settings: '/profile/settings',

  login: '/login',
  register: '/register',
  verify: '/verify',
  forgotPassword: '/forgot-password',

  admin: '/admin',
} as const

export const EXTERNAL_LINKS = {
  telegramBot: 'https://t.me/prorunuzbot',
  telegram: 'https://t.me/prorunuz',
  instagram: 'https://www.instagram.com/prorun.uz',
  facebook: 'https://www.facebook.com/prorun.uz',
  strava: 'https://www.strava.com/clubs/prorun',
  email: 'mailto:info@prorun.uz',
  phone: 'tel:+998989990066',
} as const

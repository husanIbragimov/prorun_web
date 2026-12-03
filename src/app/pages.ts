import { lazy } from 'react'

/** Har bir sahifa alohida chunk — foydalanuvchi faqat ochgan sahifasini yuklaydi */
export const HomePage = lazy(() => import('@/pages/user/home/HomePage'))
export const CompetitionPage = lazy(() => import('@/pages/user/competition/CompetitionPage'))
export const CompetitionsPage = lazy(() => import('@/pages/user/competitions/CompetitionsPage'))
export const ResultsListPage = lazy(() => import('@/pages/user/results-list/ResultsListPage'))
export const ResultsPage = lazy(() => import('@/pages/user/results/ResultsPage'))
export const MyCompetitionsPage = lazy(() => import('@/pages/user/my-competitions/MyCompetitionsPage'))
export const ProfileLayout = lazy(() => import('@/pages/user/profile/ProfileLayout'))
export const ProfileOverviewPage = lazy(() => import('@/pages/user/profile/ProfileOverviewPage'))
export const MedalsPage = lazy(() => import('@/pages/user/profile/MedalsPage'))
export const SettingsPage = lazy(() => import('@/pages/user/profile/SettingsPage'))
export const ClubsPage = lazy(() => import('@/pages/user/clubs/ClubsPage'))
export const NewsPage = lazy(() => import('@/pages/user/news/NewsPage'))
export const NewsDetailPage = lazy(() => import('@/pages/user/news/NewsDetailPage'))
export const AboutPage = lazy(() => import('@/pages/user/about/AboutPage'))
export const LoginPage = lazy(() => import('@/pages/user/auth/LoginPage'))
export const RegisterPage = lazy(() => import('@/pages/user/auth/RegisterPage'))
export const VerifyPage = lazy(() => import('@/pages/user/auth/VerifyPage'))
export const ForgotPasswordPage = lazy(() => import('@/pages/user/auth/ForgotPasswordPage'))
export const NotFoundPage = lazy(() => import('@/pages/user/not-found/NotFoundPage'))

export const AdminDashboardPage = lazy(() => import('@/pages/admin/dashboard/DashboardPage'))

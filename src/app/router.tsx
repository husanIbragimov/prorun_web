import { createBrowserRouter } from 'react-router-dom'
import { AdminLayout } from '@/layouts/AdminLayout'
import { UserLayout } from '@/layouts/UserLayout'
import { GuestOnly, RequireAdmin, RequireAuth } from '@/modules/auth/guards'
import * as Page from './pages'

export const router = createBrowserRouter([
  {
    element: <UserLayout />,
    children: [
      { index: true, element: <Page.HomePage /> },
      { path: 'competitions', element: <Page.CompetitionsPage /> },
      { path: 'competitions/:id', element: <Page.CompetitionPage /> },
      { path: 'results', element: <Page.ResultsListPage /> },
      { path: 'results/:id', element: <Page.ResultsPage /> },
      { path: 'clubs', element: <Page.ClubsPage /> },
      { path: 'news', element: <Page.NewsPage /> },
      { path: 'news/:id', element: <Page.NewsDetailPage /> },
      { path: 'about', element: <Page.AboutPage /> },

      {
        element: <GuestOnly />,
        children: [
          { path: 'login', element: <Page.LoginPage /> },
          { path: 'register', element: <Page.RegisterPage /> },
          { path: 'verify', element: <Page.VerifyPage /> },
          { path: 'forgot-password', element: <Page.ForgotPasswordPage /> },
        ],
      },

      {
        element: <RequireAuth />,
        children: [
          { path: 'my-competitions', element: <Page.MyCompetitionsPage /> },
          {
            path: 'profile',
            element: <Page.ProfileLayout />,
            children: [
              { index: true, element: <Page.ProfileOverviewPage /> },
              { path: 'medals', element: <Page.MedalsPage /> },
              { path: 'settings', element: <Page.SettingsPage /> },
            ],
          },
        ],
      },

      { path: '*', element: <Page.NotFoundPage /> },
    ],
  },

  {
    path: 'admin',
    element: <RequireAdmin />,
    children: [
      {
        element: <AdminLayout />,
        children: [{ index: true, element: <Page.AdminDashboardPage /> }],
      },
    ],
  },
])

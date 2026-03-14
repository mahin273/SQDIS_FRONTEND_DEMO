import { createBrowserRouter } from 'react-router-dom'
import { lazy, Suspense } from 'react'

// Route guards
import { ProtectedRoute } from './ProtectedRoute'
import { PublicRoute } from './PublicRoute'

// Layouts
import { MainLayout } from '@/components/layout/MainLayout'

// Common components
import { PageLoader } from '@/components/common/PageLoader'

// Pages
import { NotFoundPage } from '@/pages/NotFoundPage'

// Landing page (lazy loaded)
const LandingPage = lazy(() => import('@/pages/LandingPage').then(m => ({ default: m.LandingPage })))

// Auth pages (lazy loaded)
const LoginPage = lazy(() => import('@/pages/auth/LoginPage').then(m => ({ default: m.LoginPage })))
const RegisterPage = lazy(() => import('@/pages/auth/RegisterPage').then(m => ({ default: m.RegisterPage })))
const ForgotPasswordPage = lazy(() => import('@/pages/auth/ForgotPasswordPage').then(m => ({ default: m.ForgotPasswordPage })))
const OAuthCallbackPage = lazy(() => import('@/pages/auth/OAuthCallbackPage').then(m => ({ default: m.OAuthCallbackPage })))

// Setup pages (lazy loaded)
const OrganizationSetupPage = lazy(() => import('@/pages/setup/OrganizationSetupPage').then(m => ({ default: m.OrganizationSetupPage })))

// Main pages (lazy loaded)
const DashboardPage = lazy(() => import('@/pages/DashboardPage').then(m => ({ default: m.DashboardPage })))

// Developer pages
const DeveloperProfilePage = lazy(() => import('@/pages/developers/DeveloperProfilePage').then(m => ({ default: m.DeveloperProfilePage })))
const LeaderboardPage = lazy(() => import('@/pages/developers/LeaderboardPage').then(m => ({ default: m.LeaderboardPage })))

// Settings pages
const SettingsPage = lazy(() => import('@/pages/settings/SettingsPage').then(m => ({ default: m.SettingsPage })))
const EmailAliasesPage = lazy(() => import('@/pages/settings/EmailAliasesPage').then(m => ({ default: m.EmailAliasesPage })))
const MembersPage = lazy(() => import('@/pages/settings/MembersPage').then(m => ({ default: m.MembersPage })))
const InvitationsPage = lazy(() => import('@/pages/settings/InvitationsPage').then(m => ({ default: m.InvitationsPage })))
const GitHubSettingsPage = lazy(() => import('@/pages/settings/GitHubSettingsPage').then(m => ({ default: m.GitHubSettingsPage })))
const RepositoriesPage = lazy(() => import('@/pages/settings/RepositoriesPage').then(m => ({ default: m.RepositoriesPage })))
const UnmappedEmailsPage = lazy(() => import('@/pages/settings/UnmappedEmailsPage').then(m => ({ default: m.UnmappedEmailsPage })))

// Teams pages
const TeamsPage = lazy(() => import('@/pages/teams/TeamsPage').then(m => ({ default: m.TeamsPage })))
const TeamDetailPage = lazy(() => import('@/pages/teams/TeamDetailPage').then(m => ({ default: m.TeamDetailPage })))

// Projects pages
const ProjectsPage = lazy(() => import('@/pages/projects/ProjectsPage').then(m => ({ default: m.ProjectsPage })))
const ProjectDetailPage = lazy(() => import('@/pages/projects/ProjectDetailPage').then(m => ({ default: m.ProjectDetailPage })))

// Reviews pages
const ReviewsPage = lazy(() => import('@/pages/reviews/ReviewsPage').then(m => ({ default: m.ReviewsPage })))
const ReviewDebtPage = lazy(() => import('@/pages/reviews/ReviewDebtPage').then(m => ({ default: m.ReviewDebtPage })))

// Sprints pages
const SprintsPage = lazy(() => import('@/pages/sprints/SprintsPage').then(m => ({ default: m.SprintsPage })))
const SprintDetailPage = lazy(() => import('@/pages/sprints/SprintDetailPage').then(m => ({ default: m.SprintDetailPage })))

// Releases pages
const ReleasesPage = lazy(() => import('@/pages/releases/ReleasesPage').then(m => ({ default: m.ReleasesPage })))

// Reports pages
const ReportsPage = lazy(() => import('@/pages/reports/ReportsPage').then(m => ({ default: m.ReportsPage })))

// Debt pages
const DebtPage = lazy(() => import('@/pages/debt/DebtPage').then(m => ({ default: m.DebtPage })))

// Onboarding pages
const OnboardingPage = lazy(() => import('@/pages/onboarding/OnboardingPage').then(m => ({ default: m.OnboardingPage })))

// Alerts pages
const AlertsPage = lazy(() => import('@/pages/alerts/AlertsPage').then(m => ({ default: m.AlertsPage })))

// Goals pages
const GoalsPage = lazy(() => import('@/pages/goals/GoalsPage').then(m => ({ default: m.GoalsPage })))

export const router = createBrowserRouter([
  // Landing page (public, no auth required)
  {
    path: '/',
    element: (
      <Suspense fallback={<PageLoader />}>
        <LandingPage />
      </Suspense>
    ),
  },

  // OAuth callback (no layout)
  {
    path: '/auth/callback',
    element: (
      <Suspense fallback={<PageLoader />}>
        <OAuthCallbackPage />
      </Suspense>
    ),
  },

  // Public routes (auth) - Login has its own layout
  {
    element: <PublicRoute />,
    children: [
      {
        path: '/login',
        element: (
          <Suspense fallback={<PageLoader />}>
            <LoginPage />
          </Suspense>
        ),
      },
      {
        path: '/register',
        element: (
          <Suspense fallback={<PageLoader />}>
            <RegisterPage />
          </Suspense>
        ),
      },
      {
        path: '/forgot-password',
        element: (
          <Suspense fallback={<PageLoader />}>
            <ForgotPasswordPage />
          </Suspense>
        ),
      },
    ],
  },

  // Organization setup (protected but no main layout)
  {
    element: <ProtectedRoute />,
    children: [
      {
        path: '/setup/organization',
        element: (
          <Suspense fallback={<PageLoader />}>
            <OrganizationSetupPage />
          </Suspense>
        ),
      },
    ],
  },

  // Protected routes with main layout
  {
    element: <ProtectedRoute />,
    children: [
      {
        element: <MainLayout />,
        children: [
          {
            path: '/dashboard',
            element: (
              <Suspense fallback={<PageLoader />}>
                <DashboardPage />
              </Suspense>
            ),
          },
          // Teams
          {
            path: '/teams',
            element: (
              <Suspense fallback={<PageLoader />}>
                <TeamsPage />
              </Suspense>
            ),
          },
          {
            path: '/teams/:id',
            element: (
              <Suspense fallback={<PageLoader />}>
                <TeamDetailPage />
              </Suspense>
            ),
          },
          // Projects
          {
            path: '/projects',
            element: (
              <Suspense fallback={<PageLoader />}>
                <ProjectsPage />
              </Suspense>
            ),
          },
          {
            path: '/projects/:id',
            element: (
              <Suspense fallback={<PageLoader />}>
                <ProjectDetailPage />
              </Suspense>
            ),
          },
          // Developers
          {
            path: '/developers',
            element: (
              <Suspense fallback={<PageLoader />}>
                <LeaderboardPage />
              </Suspense>
            ),
          },
          {
            path: '/developers/:id',
            element: (
              <Suspense fallback={<PageLoader />}>
                <DeveloperProfilePage />
              </Suspense>
            ),
          },
          // Leaderboard
          {
            path: '/leaderboard',
            element: (
              <Suspense fallback={<PageLoader />}>
                <LeaderboardPage />
              </Suspense>
            ),
          },
          // Reviews
          {
            path: '/reviews',
            element: (
              <Suspense fallback={<PageLoader />}>
                <ReviewsPage />
              </Suspense>
            ),
          },
          {
            path: '/reviews/debt',
            element: (
              <Suspense fallback={<PageLoader />}>
                <ReviewDebtPage />
              </Suspense>
            ),
          },
          // Sprints
          {
            path: '/sprints',
            element: (
              <Suspense fallback={<PageLoader />}>
                <SprintsPage />
              </Suspense>
            ),
          },
          {
            path: '/sprints/:id',
            element: (
              <Suspense fallback={<PageLoader />}>
                <SprintDetailPage />
              </Suspense>
            ),
          },
          // Releases
          {
            path: '/releases',
            element: (
              <Suspense fallback={<PageLoader />}>
                <ReleasesPage />
              </Suspense>
            ),
          },
          {
            path: '/releases/:id',
            element: (
              <Suspense fallback={<PageLoader />}>
                <div className="p-6">Release Detail Page (Coming Soon)</div>
              </Suspense>
            ),
          },
          // Goals
          {
            path: '/goals',
            element: (
              <Suspense fallback={<PageLoader />}>
                <GoalsPage />
              </Suspense>
            ),
          },
          // Alerts
          {
            path: '/alerts',
            element: (
              <Suspense fallback={<PageLoader />}>
                <AlertsPage />
              </Suspense>
            ),
          },
          // Technical Debt
          {
            path: '/debt',
            element: (
              <Suspense fallback={<PageLoader />}>
                <DebtPage />
              </Suspense>
            ),
          },
          // Onboarding
          {
            path: '/onboarding',
            element: (
              <Suspense fallback={<PageLoader />}>
                <OnboardingPage />
              </Suspense>
            ),
          },
          // Reports
          {
            path: '/reports',
            element: (
              <Suspense fallback={<PageLoader />}>
                <ReportsPage />
              </Suspense>
            ),
          },
          // Settings
          {
            path: '/settings',
            element: (
              <Suspense fallback={<PageLoader />}>
                <SettingsPage />
              </Suspense>
            ),
          },
          {
            path: '/settings/profile',
            element: (
              <Suspense fallback={<PageLoader />}>
                <SettingsPage />
              </Suspense>
            ),
          },
          {
            path: '/settings/emails',
            element: (
              <Suspense fallback={<PageLoader />}>
                <EmailAliasesPage />
              </Suspense>
            ),
          },
          {
            path: '/settings/organization',
            element: (
              <Suspense fallback={<PageLoader />}>
                <SettingsPage />
              </Suspense>
            ),
          },
          {
            path: '/settings/github',
            element: (
              <Suspense fallback={<PageLoader />}>
                <GitHubSettingsPage />
              </Suspense>
            ),
          },
          {
            path: '/settings/members',
            element: (
              <Suspense fallback={<PageLoader />}>
                <MembersPage />
              </Suspense>
            ),
          },
          {
            path: '/settings/invitations',
            element: (
              <Suspense fallback={<PageLoader />}>
                <InvitationsPage />
              </Suspense>
            ),
          },
          {
            path: '/settings/repositories',
            element: (
              <Suspense fallback={<PageLoader />}>
                <RepositoriesPage />
              </Suspense>
            ),
          },
          {
            path: '/settings/unmapped-emails',
            element: (
              <Suspense fallback={<PageLoader />}>
                <UnmappedEmailsPage />
              </Suspense>
            ),
          },
        ],
      },
    ],
  },

  // 404
  {
    path: '*',
    element: <NotFoundPage />,
  },
])

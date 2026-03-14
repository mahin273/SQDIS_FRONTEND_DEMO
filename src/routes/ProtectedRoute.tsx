import { useEffect, useState } from 'react'
import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuthStore, useOrganizationStore } from '@/stores'
import { organizationService } from '@/services'
import { PageLoader } from '@/components/common/PageLoader'

export function ProtectedRoute() {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated)
  const { currentOrganization, organizations, setOrganizations, setCurrentOrganization, isHydrated } = useOrganizationStore()
  const [isLoading, setIsLoading] = useState(true)
  const location = useLocation()

  useEffect(() => {
    const fetchOrganizations = async () => {
      // Skip if not authenticated or already have organizations
      if (!isAuthenticated) {
        setIsLoading(false)
        return
      }

      // Wait for store hydration
      if (!isHydrated) {
        return
      }

      // If we already have a current organization, we're good
      if (currentOrganization) {
        setIsLoading(false)
        return
      }

      // Fetch organizations from DB
      try {
        const orgs = await organizationService.getMyOrganizations()
        if (orgs.length > 0) {
          setOrganizations(orgs)
          setCurrentOrganization(orgs[0])
        }
      } catch (error) {
        console.error('Failed to fetch organizations:', error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchOrganizations()
  }, [isAuthenticated, isHydrated, currentOrganization, setOrganizations, setCurrentOrganization])

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  // Show loader while fetching organizations
  if (isLoading || !isHydrated) {
    return <PageLoader />
  }

  // Redirect to setup if no organization exists (except if already on setup page)
  if (!currentOrganization && organizations.length === 0 && !location.pathname.startsWith('/setup')) {
    return <Navigate to="/setup/organization" replace />
  }

  return <Outlet />
}

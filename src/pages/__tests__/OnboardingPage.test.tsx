import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { OnboardingPage } from '../onboarding/OnboardingPage'

// Mock framer-motion to avoid animation issues in tests
vi.mock('framer-motion', () => ({
  motion: {
    div: ({ children, ...props }: any) => <div {...props}>{children}</div>,
    span: ({ children, ...props }: any) => <span {...props}>{children}</span>,
  },
  AnimatePresence: ({ children }: any) => children,
}))

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { retry: false },
    mutations: { retry: false },
  },
})

function renderWithProviders(ui: React.ReactElement) {
  return render(
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>{ui}</BrowserRouter>
    </QueryClientProvider>
  )
}

describe('OnboardingPage', () => {
  it('renders onboarding page header', () => {
    renderWithProviders(<OnboardingPage />)
    
    expect(screen.getByText('Developer Onboarding')).toBeInTheDocument()
    expect(screen.getByText(/track and manage new developer onboarding/i)).toBeInTheDocument()
  })

  it('renders summary stats cards', () => {
    renderWithProviders(<OnboardingPage />)
    
    // Use getAllByText for elements that appear multiple times
    expect(screen.getAllByText('In Progress').length).toBeGreaterThan(0)
    expect(screen.getAllByText('At Risk').length).toBeGreaterThan(0)
    expect(screen.getAllByText('Completed').length).toBeGreaterThan(0)
  })

  it('renders onboarding developer cards', () => {
    renderWithProviders(<OnboardingPage />)
    
    // Check for developer names in onboarding
    expect(screen.getByText('John Smith')).toBeInTheDocument()
  })

  it('renders filter dropdowns', () => {
    renderWithProviders(<OnboardingPage />)
    
    // Check for filter buttons
    const allButtons = screen.getAllByRole('button', { name: /all/i })
    expect(allButtons.length).toBeGreaterThan(0)
  })

  it('displays onboarding progress information', () => {
    renderWithProviders(<OnboardingPage />)
    
    // Check for progress indicators
    const progressElements = screen.getAllByText(/onboarding progress/i)
    expect(progressElements.length).toBeGreaterThan(0)
  })
})

import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { GoalsPage } from '../goals/GoalsPage'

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

describe('GoalsPage', () => {
  it('renders goals page header', () => {
    renderWithProviders(<GoalsPage />)
    
    expect(screen.getByText('Quality Goals')).toBeInTheDocument()
    expect(screen.getByText(/track and manage quality objectives/i)).toBeInTheDocument()
  })

  it('renders summary stats cards', () => {
    renderWithProviders(<GoalsPage />)
    
    expect(screen.getByText('Total Goals')).toBeInTheDocument()
    // Use getAllByText for elements that appear multiple times
    expect(screen.getAllByText('In Progress').length).toBeGreaterThan(0)
    expect(screen.getAllByText('At Risk').length).toBeGreaterThan(0)
    expect(screen.getAllByText('Achieved').length).toBeGreaterThan(0)
    expect(screen.getByText('Avg Progress')).toBeInTheDocument()
  })

  it('renders goal cards with progress bars', () => {
    renderWithProviders(<GoalsPage />)
    
    expect(screen.getByText('Improve Team DQS Score')).toBeInTheDocument()
    expect(screen.getByText('Achieve 90% Test Coverage')).toBeInTheDocument()
  })

  it('renders at-risk goals with warning indicator', () => {
    renderWithProviders(<GoalsPage />)
    
    // At-risk goals should have the "At Risk" badge
    const atRiskBadges = screen.getAllByText('At Risk')
    expect(atRiskBadges.length).toBeGreaterThan(0)
  })

  it('renders create goal button', () => {
    renderWithProviders(<GoalsPage />)
    
    expect(screen.getByRole('button', { name: /create goal/i })).toBeInTheDocument()
  })

  it('opens create goal modal when button clicked', () => {
    renderWithProviders(<GoalsPage />)
    
    const createButton = screen.getByRole('button', { name: /create goal/i })
    fireEvent.click(createButton)
    
    expect(screen.getByText('Create New Goal')).toBeInTheDocument()
  })

  it('renders tabs for filtering goals', () => {
    renderWithProviders(<GoalsPage />)
    
    expect(screen.getByRole('button', { name: /all goals/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /at risk/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /achieved/i })).toBeInTheDocument()
  })

  it('displays key results for OKR goals', () => {
    renderWithProviders(<GoalsPage />)
    
    // Multiple goals have key results
    const keyResultsElements = screen.getAllByText(/key results/i)
    expect(keyResultsElements.length).toBeGreaterThan(0)
  })
})

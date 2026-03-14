import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { DashboardPage } from '../DashboardPage'

// Mock framer-motion to avoid animation issues in tests
vi.mock('framer-motion', () => ({
  motion: {
    div: ({ children, ...props }: any) => <div {...props}>{children}</div>,
    span: ({ children, ...props }: any) => <span {...props}>{children}</span>,
    circle: (props: any) => <circle {...props} />,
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

describe('DashboardPage', () => {
  it('renders dashboard header', () => {
    renderWithProviders(<DashboardPage />)
    
    expect(screen.getByText('Dashboard')).toBeInTheDocument()
    expect(screen.getByText(/welcome back/i)).toBeInTheDocument()
  })

  it('renders stat cards', () => {
    renderWithProviders(<DashboardPage />)
    
    expect(screen.getByText('Developer Quality Score')).toBeInTheDocument()
    expect(screen.getByText('Commits This Week')).toBeInTheDocument()
    expect(screen.getByText('Reviews Completed')).toBeInTheDocument()
    expect(screen.getByText('Bugs Fixed')).toBeInTheDocument()
  })

  it('renders DQS score card', () => {
    renderWithProviders(<DashboardPage />)
    
    expect(screen.getByText('Your DQS Score')).toBeInTheDocument()
    expect(screen.getByText('Code Quality')).toBeInTheDocument()
    expect(screen.getByText('Review Speed')).toBeInTheDocument()
    expect(screen.getByText('Bug Fix Rate')).toBeInTheDocument()
  })

  it('renders recent commits section', () => {
    renderWithProviders(<DashboardPage />)
    
    expect(screen.getByText('Recent Commits')).toBeInTheDocument()
    expect(screen.getByText('feat: Add user authentication')).toBeInTheDocument()
  })

  it('renders pending reviews section', () => {
    renderWithProviders(<DashboardPage />)
    
    expect(screen.getByText('Pending Reviews')).toBeInTheDocument()
    expect(screen.getByText('Add new dashboard widgets')).toBeInTheDocument()
  })

  it('renders active goals section', () => {
    renderWithProviders(<DashboardPage />)
    
    expect(screen.getByText('Active Goals')).toBeInTheDocument()
    expect(screen.getByText('Increase DQS to 85')).toBeInTheDocument()
  })

  it('renders team overview section', () => {
    renderWithProviders(<DashboardPage />)
    
    expect(screen.getByText('Team Overview')).toBeInTheDocument()
    expect(screen.getByText('Frontend Team')).toBeInTheDocument()
    expect(screen.getByText('Backend Team')).toBeInTheDocument()
  })
})

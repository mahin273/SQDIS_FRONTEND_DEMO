import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ReleasesPage } from '../releases/ReleasesPage'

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

describe('ReleasesPage', () => {
  it('renders releases page header', () => {
    renderWithProviders(<ReleasesPage />)
    
    expect(screen.getByText('Releases')).toBeInTheDocument()
    expect(screen.getByText(/plan and track your software releases/i)).toBeInTheDocument()
  })

  it('renders create release button', () => {
    renderWithProviders(<ReleasesPage />)
    
    expect(screen.getByRole('button', { name: /create release/i })).toBeInTheDocument()
  })

  it('renders summary statistics cards', () => {
    renderWithProviders(<ReleasesPage />)
    
    expect(screen.getByText('In Progress')).toBeInTheDocument()
    expect(screen.getByText('Ready to Release')).toBeInTheDocument()
    expect(screen.getByText('Released')).toBeInTheDocument()
    expect(screen.getByText('Avg Readiness')).toBeInTheDocument()
  })

  it('renders search input', () => {
    renderWithProviders(<ReleasesPage />)
    
    expect(screen.getByPlaceholderText(/search releases/i)).toBeInTheDocument()
  })

  it('renders filter dropdowns', () => {
    renderWithProviders(<ReleasesPage />)
    
    expect(screen.getByText(/status:/i)).toBeInTheDocument()
    expect(screen.getByText(/sort:/i)).toBeInTheDocument()
  })

  it('renders release cards with readiness scores', () => {
    renderWithProviders(<ReleasesPage />)
    
    // Check for release names
    expect(screen.getByText('Q4 Release')).toBeInTheDocument()
    expect(screen.getByText('Hotfix Release')).toBeInTheDocument()
    
    // Check for readiness score labels
    const readinessLabels = screen.getAllByText('Readiness Score')
    expect(readinessLabels.length).toBeGreaterThan(0)
  })

  it('displays associated sprints on release cards', () => {
    renderWithProviders(<ReleasesPage />)
    
    // Check for associated sprints section
    const associatedSprintsLabels = screen.getAllByText(/associated sprints/i)
    expect(associatedSprintsLabels.length).toBeGreaterThan(0)
  })

  it('opens create release modal when button clicked', () => {
    renderWithProviders(<ReleasesPage />)
    
    const createButton = screen.getByRole('button', { name: /create release/i })
    fireEvent.click(createButton)
    
    expect(screen.getByText('Create New Release')).toBeInTheDocument()
    expect(screen.getByText('Release Name *')).toBeInTheDocument()
    expect(screen.getByText('Version *')).toBeInTheDocument()
  })

  it('displays version numbers on release cards', () => {
    renderWithProviders(<ReleasesPage />)
    
    expect(screen.getByText('v2.5.0')).toBeInTheDocument()
    expect(screen.getByText('v2.4.2')).toBeInTheDocument()
  })
})

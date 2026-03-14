import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { SprintsPage } from '../sprints/SprintsPage'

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

describe('SprintsPage', () => {
  it('renders sprints page header', () => {
    renderWithProviders(<SprintsPage />)
    
    expect(screen.getByText('Sprints')).toBeInTheDocument()
    expect(screen.getByText(/plan and track/i)).toBeInTheDocument()
  })

  it('renders create sprint button', () => {
    renderWithProviders(<SprintsPage />)
    
    expect(screen.getByRole('button', { name: /create sprint/i })).toBeInTheDocument()
  })

  it('renders search input', () => {
    renderWithProviders(<SprintsPage />)
    
    expect(screen.getByPlaceholderText(/search sprints/i)).toBeInTheDocument()
  })

  it('renders filter dropdowns', () => {
    renderWithProviders(<SprintsPage />)
    
    expect(screen.getByText(/status:/i)).toBeInTheDocument()
    expect(screen.getByText(/team:/i)).toBeInTheDocument()
  })

  it('renders active sprint card when active sprint exists', () => {
    renderWithProviders(<SprintsPage />)
    
    // Check for active sprint indicator
    expect(screen.getByText('Sprint 24')).toBeInTheDocument()
    expect(screen.getByText('Active')).toBeInTheDocument()
  })

  it('renders sprint progress bar', () => {
    renderWithProviders(<SprintsPage />)
    
    expect(screen.getByText('Sprint Progress')).toBeInTheDocument()
  })

  it('opens create sprint modal when button clicked', () => {
    renderWithProviders(<SprintsPage />)
    
    const createButton = screen.getByRole('button', { name: /create sprint/i })
    fireEvent.click(createButton)
    
    expect(screen.getByText('Create New Sprint')).toBeInTheDocument()
    expect(screen.getByText('Sprint Name *')).toBeInTheDocument()
  })
})

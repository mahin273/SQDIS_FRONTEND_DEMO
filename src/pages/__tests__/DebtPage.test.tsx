import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { DebtPage } from '../debt/DebtPage'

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

describe('DebtPage', () => {
  it('renders debt page header', () => {
    renderWithProviders(<DebtPage />)
    
    expect(screen.getByText('Technical Debt')).toBeInTheDocument()
    expect(screen.getByText(/track and manage technical debt markers/i)).toBeInTheDocument()
  })

  it('renders summary stats cards', () => {
    renderWithProviders(<DebtPage />)
    
    expect(screen.getByText('Open Items')).toBeInTheDocument()
    expect(screen.getByText('Weighted Score')).toBeInTheDocument()
    expect(screen.getByText('TODOs')).toBeInTheDocument()
    expect(screen.getByText('Critical Items')).toBeInTheDocument()
    expect(screen.getByText('Resolved (7d)')).toBeInTheDocument()
  })

  it('renders debt items with markers', () => {
    renderWithProviders(<DebtPage />)
    
    // Check for debt marker types
    expect(screen.getAllByText('TODO').length).toBeGreaterThan(0)
    expect(screen.getAllByText('FIXME').length).toBeGreaterThan(0)
  })

  it('renders tabs for different views', () => {
    renderWithProviders(<DebtPage />)
    
    expect(screen.getByRole('button', { name: /debt items/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /hot spots/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /trends/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /recommendations/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /attribution/i })).toBeInTheDocument()
  })

  it('displays file paths for debt items', () => {
    renderWithProviders(<DebtPage />)
    
    expect(screen.getByText(/src\/services\/api\.ts/)).toBeInTheDocument()
  })
})

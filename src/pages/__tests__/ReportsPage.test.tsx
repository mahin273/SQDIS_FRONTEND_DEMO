import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ReportsPage } from '../reports/ReportsPage'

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

describe('ReportsPage', () => {
  it('renders reports page header', () => {
    renderWithProviders(<ReportsPage />)
    
    expect(screen.getByText('Reports')).toBeInTheDocument()
    expect(screen.getByText(/generate and download reports/i)).toBeInTheDocument()
  })

  it('renders PDF and CSV export buttons', () => {
    renderWithProviders(<ReportsPage />)
    
    expect(screen.getByRole('button', { name: /export pdf/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /export csv/i })).toBeInTheDocument()
  })

  it('renders summary statistics cards', () => {
    renderWithProviders(<ReportsPage />)
    
    expect(screen.getByText('Total Reports')).toBeInTheDocument()
    expect(screen.getByText('Completed')).toBeInTheDocument()
    expect(screen.getByText('Generating')).toBeInTheDocument()
    expect(screen.getByText('Failed')).toBeInTheDocument()
  })

  it('renders search input', () => {
    renderWithProviders(<ReportsPage />)
    
    expect(screen.getByPlaceholderText(/search reports/i)).toBeInTheDocument()
  })

  it('renders filter dropdowns', () => {
    renderWithProviders(<ReportsPage />)
    
    expect(screen.getByText(/type:/i)).toBeInTheDocument()
    expect(screen.getByText(/status:/i)).toBeInTheDocument()
  })

  it('renders report cards with status badges', () => {
    renderWithProviders(<ReportsPage />)
    
    // Check for report names
    expect(screen.getByText('Developer Metrics Q4 2025')).toBeInTheDocument()
    expect(screen.getByText('Team Performance Report')).toBeInTheDocument()
    
    // Check for status badges
    expect(screen.getAllByText('COMPLETED').length).toBeGreaterThan(0)
  })

  it('displays download button for completed reports', () => {
    renderWithProviders(<ReportsPage />)
    
    const downloadButtons = screen.getAllByRole('button', { name: /download/i })
    expect(downloadButtons.length).toBeGreaterThan(0)
  })

  it('displays retry button for failed reports', () => {
    renderWithProviders(<ReportsPage />)
    
    const retryButtons = screen.getAllByRole('button', { name: /retry/i })
    expect(retryButtons.length).toBeGreaterThan(0)
  })

  it('displays error message for failed reports', () => {
    renderWithProviders(<ReportsPage />)
    
    expect(screen.getByText(/no coverage data available/i)).toBeInTheDocument()
  })

  it('opens generate report modal when export button clicked', () => {
    renderWithProviders(<ReportsPage />)
    
    const exportButton = screen.getByRole('button', { name: /export pdf/i })
    fireEvent.click(exportButton)
    
    // Check for modal title (h2 element)
    expect(screen.getByRole('heading', { name: 'Generate Report' })).toBeInTheDocument()
    expect(screen.getByText('Report Name *')).toBeInTheDocument()
    expect(screen.getByText('Report Type')).toBeInTheDocument()
    expect(screen.getByText('Format')).toBeInTheDocument()
  })

  it('displays date range on report cards', () => {
    renderWithProviders(<ReportsPage />)
    
    // Check for date range display
    expect(screen.getByText(/oct 1, 2025/i)).toBeInTheDocument()
  })
})

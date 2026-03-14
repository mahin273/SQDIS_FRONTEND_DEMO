import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { AlertsPage } from '../alerts/AlertsPage'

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

describe('AlertsPage', () => {
  it('renders alerts page header', () => {
    renderWithProviders(<AlertsPage />)
    
    expect(screen.getByText('Alerts')).toBeInTheDocument()
    expect(screen.getByText(/monitor and manage anomaly alerts/i)).toBeInTheDocument()
  })

  it('renders summary stats cards', () => {
    renderWithProviders(<AlertsPage />)
    
    expect(screen.getByText('Open Alerts')).toBeInTheDocument()
    expect(screen.getByText('Critical')).toBeInTheDocument()
    expect(screen.getByText('High')).toBeInTheDocument()
    expect(screen.getByText('Acknowledged')).toBeInTheDocument()
    expect(screen.getByText('Resolved')).toBeInTheDocument()
  })

  it('renders alert cards with severity indicators', () => {
    renderWithProviders(<AlertsPage />)
    
    // Check for severity levels
    expect(screen.getAllByText('CRITICAL').length).toBeGreaterThan(0)
    expect(screen.getAllByText('HIGH').length).toBeGreaterThan(0)
  })

  it('renders alert status badges', () => {
    renderWithProviders(<AlertsPage />)
    
    expect(screen.getAllByText('OPEN').length).toBeGreaterThan(0)
    expect(screen.getAllByText('ACKNOWLEDGED').length).toBeGreaterThan(0)
    expect(screen.getAllByText('RESOLVED').length).toBeGreaterThan(0)
  })

  it('renders tabs for filtering alerts', () => {
    renderWithProviders(<AlertsPage />)
    
    expect(screen.getByRole('button', { name: /all alerts/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /open\d+/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /history/i })).toBeInTheDocument()
  })

  it('displays alert titles and messages', () => {
    renderWithProviders(<AlertsPage />)
    
    expect(screen.getByText('Unusual commit size detected')).toBeInTheDocument()
  })
})

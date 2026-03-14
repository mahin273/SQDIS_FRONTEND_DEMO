import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

// Mock framer-motion to avoid animation issues in tests
vi.mock('framer-motion', () => ({
  motion: {
    div: ({ children, ...props }: any) => <div {...props}>{children}</div>,
    span: ({ children, ...props }: any) => <span {...props}>{children}</span>,
    circle: (props: any) => <circle {...props} />,
    button: ({ children, ...props }: any) => <button {...props}>{children}</button>,
    tr: ({ children, ...props }: any) => <tr {...props}>{children}</tr>,
  },
  AnimatePresence: ({ children }: any) => <>{children}</>,
}))

// Import after mocking
import { ReviewsPage } from '../reviews/ReviewsPage'

let queryClient: QueryClient

beforeEach(() => {
  queryClient = new QueryClient({
    defaultOptions: {
      queries: { retry: false },
      mutations: { retry: false },
    },
  })
})

function renderWithProviders(ui: React.ReactElement) {
  return render(
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>{ui}</BrowserRouter>
    </QueryClientProvider>
  )
}

describe('ReviewsPage', () => {
  it('renders reviews page header', () => {
    renderWithProviders(<ReviewsPage />)
    
    expect(screen.getByText('Code Reviews')).toBeInTheDocument()
    expect(screen.getByText(/track and manage/i)).toBeInTheDocument()
  })

  it('renders review statistics cards', () => {
    renderWithProviders(<ReviewsPage />)
    
    expect(screen.getByText('Total Reviews')).toBeInTheDocument()
    expect(screen.getByText('Avg Turnaround')).toBeInTheDocument()
    expect(screen.getByText('Approval Rate')).toBeInTheDocument()
  })

  it('renders search input', () => {
    renderWithProviders(<ReviewsPage />)
    
    expect(screen.getByPlaceholderText(/search reviews/i)).toBeInTheDocument()
  })

  it('renders filter dropdowns', () => {
    renderWithProviders(<ReviewsPage />)
    
    expect(screen.getByText(/state:/i)).toBeInTheDocument()
    expect(screen.getByText(/turnaround:/i)).toBeInTheDocument()
  })

  it('renders review history section', () => {
    renderWithProviders(<ReviewsPage />)
    
    // Check for review history section header
    expect(screen.getByText('Review History')).toBeInTheDocument()
  })
})

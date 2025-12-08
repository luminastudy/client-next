import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import {
  Loading,
  SpinnerOnly,
  InlineLoading,
  SectionLoading,
  PageLoading,
  FullscreenLoading,
} from './Loading'

describe('Loading', () => {
  it('renders with default message', () => {
    render(<Loading />)
    expect(screen.getByText('Loading...')).toBeInTheDocument()
  })

  it('renders with custom message', () => {
    render(<Loading message="Please wait..." />)
    expect(screen.getByText('Please wait...')).toBeInTheDocument()
  })

  it('hides message when showMessage is false', () => {
    render(<Loading message="Loading..." showMessage={false} />)
    expect(screen.queryByText('Loading...')).not.toBeInTheDocument()
  })

  it('has accessible role', () => {
    render(<Loading />)
    expect(screen.getByRole('status')).toBeInTheDocument()
  })

  it('renders with different sizes', () => {
    const { rerender } = render(<Loading size="sm" />)
    expect(screen.getByRole('status')).toBeInTheDocument()

    rerender(<Loading size="lg" />)
    expect(screen.getByRole('status')).toBeInTheDocument()

    rerender(<Loading size="xl" />)
    expect(screen.getByRole('status')).toBeInTheDocument()
  })

  it('applies custom className', () => {
    const { container } = render(<Loading className="custom-class" />)
    expect(container.firstChild).toHaveClass('custom-class')
  })
})

describe('SpinnerOnly', () => {
  it('renders spinner without message', () => {
    render(<SpinnerOnly />)
    expect(screen.getByRole('status')).toBeInTheDocument()
    expect(screen.queryByText(/loading/i)).not.toBeInTheDocument()
  })

  it('renders with different sizes', () => {
    const { rerender } = render(<SpinnerOnly size="xs" />)
    expect(screen.getByRole('status')).toBeInTheDocument()

    rerender(<SpinnerOnly size="md" />)
    expect(screen.getByRole('status')).toBeInTheDocument()
  })
})

describe('InlineLoading', () => {
  it('renders with default message', () => {
    render(<InlineLoading />)
    expect(screen.getByText('Loading...')).toBeInTheDocument()
  })

  it('renders with custom message', () => {
    render(<InlineLoading message="Saving..." />)
    expect(screen.getByText('Saving...')).toBeInTheDocument()
  })
})

describe('SectionLoading', () => {
  it('renders with default message', () => {
    render(<SectionLoading />)
    expect(screen.getByText('Loading...')).toBeInTheDocument()
  })

  it('renders with custom message', () => {
    render(<SectionLoading message="Fetching data..." />)
    expect(screen.getByText('Fetching data...')).toBeInTheDocument()
  })
})

describe('PageLoading', () => {
  it('renders with default message', () => {
    render(<PageLoading />)
    expect(screen.getByText('Loading...')).toBeInTheDocument()
  })

  it('renders with custom message', () => {
    render(<PageLoading message="Loading page..." />)
    expect(screen.getByText('Loading page...')).toBeInTheDocument()
  })
})

describe('FullscreenLoading', () => {
  it('renders with default message', () => {
    render(<FullscreenLoading />)
    expect(screen.getByText('Please wait...')).toBeInTheDocument()
  })

  it('renders with custom message', () => {
    render(<FullscreenLoading message="Processing..." />)
    expect(screen.getByText('Processing...')).toBeInTheDocument()
  })

  it('has fixed positioning', () => {
    const { container } = render(<FullscreenLoading />)
    expect(container.firstChild).toHaveClass('fixed')
  })
})

import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { SearchInput } from './SearchInput'

describe('SearchInput', () => {
  it('renders with placeholder', () => {
    render(<SearchInput placeholder="Search courses..." />)
    expect(screen.getByPlaceholderText('Search courses...')).toBeInTheDocument()
  })

  it('renders search icon', () => {
    const { container } = render(<SearchInput />)
    expect(container.querySelector('svg')).toBeInTheDocument()
  })

  it('handles controlled value', async () => {
    const onChange = vi.fn()
    render(<SearchInput value="test" onChange={onChange} />)

    const input = screen.getByRole('searchbox')
    expect(input).toHaveValue('test')

    await userEvent.type(input, 'x')
    expect(onChange).toHaveBeenCalled()
  })

  it('handles uncontrolled value', async () => {
    render(<SearchInput />)

    const input = screen.getByRole('searchbox')
    await userEvent.type(input, 'hello')
    expect(input).toHaveValue('hello')
  })

  it('shows clear button when has value', async () => {
    const onClear = vi.fn()
    render(<SearchInput value="test" onClear={onClear} />)

    const clearButton = screen.getByRole('button', { name: /clear search/i })
    expect(clearButton).toBeInTheDocument()

    await userEvent.click(clearButton)
    expect(onClear).toHaveBeenCalled()
  })

  it('hides clear button when empty', () => {
    render(<SearchInput value="" />)
    expect(screen.queryByRole('button', { name: /clear/i })).not.toBeInTheDocument()
  })

  it('hides clear button when showClear is false', () => {
    render(<SearchInput value="test" showClear={false} />)
    expect(screen.queryByRole('button', { name: /clear/i })).not.toBeInTheDocument()
  })

  it('shows loading spinner when loading', () => {
    const { container } = render(<SearchInput loading />)
    expect(container.querySelector('.animate-spin')).toBeInTheDocument()
  })

  it('renders with different sizes', () => {
    const { rerender } = render(<SearchInput size="sm" />)
    expect(screen.getByRole('searchbox')).toBeInTheDocument()

    rerender(<SearchInput size="lg" />)
    expect(screen.getByRole('searchbox')).toBeInTheDocument()
  })

  it('can be disabled', () => {
    render(<SearchInput disabled />)
    expect(screen.getByRole('searchbox')).toBeDisabled()
  })

  it('applies fullWidth style', () => {
    const { container } = render(<SearchInput fullWidth />)
    expect(container.firstChild).toHaveClass('w-full')
  })
})

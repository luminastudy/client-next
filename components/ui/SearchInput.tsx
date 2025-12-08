import { forwardRef, type InputHTMLAttributes, useCallback, useState } from 'react'

type SearchInputSize = 'sm' | 'md' | 'lg'

interface SearchInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'type'> {
  /** Size variant */
  size?: SearchInputSize
  /** Loading state */
  loading?: boolean
  /** Show clear button when input has value */
  showClear?: boolean
  /** Called when clear button is clicked */
  onClear?: () => void
  /** Full width */
  fullWidth?: boolean
}

const sizeStyles: Record<SearchInputSize, string> = {
  sm: 'py-1.5 ps-8 pe-8 text-sm',
  md: 'py-2 ps-10 pe-10 text-sm',
  lg: 'py-3 ps-12 pe-12 text-base',
}

const iconSizes: Record<SearchInputSize, string> = {
  sm: 'h-4 w-4',
  md: 'h-5 w-5',
  lg: 'h-6 w-6',
}

const iconPositions: Record<SearchInputSize, { left: string; right: string }> = {
  sm: { left: 'start-2', right: 'end-2' },
  md: { left: 'start-3', right: 'end-3' },
  lg: { left: 'start-4', right: 'end-4' },
}

/**
 * Search input with icon and optional clear button
 */
export const SearchInput = forwardRef<HTMLInputElement, SearchInputProps>(
  function SearchInput(
    {
      size = 'md',
      loading = false,
      showClear = true,
      onClear,
      fullWidth = false,
      className = '',
      value,
      onChange,
      ...props
    },
    ref
  ) {
    const [internalValue, setInternalValue] = useState('')
    const currentValue = value !== undefined ? value : internalValue

    const handleChange = useCallback(
      (e: React.ChangeEvent<HTMLInputElement>) => {
        if (value === undefined) {
          setInternalValue(e.target.value)
        }
        onChange?.(e)
      },
      [value, onChange]
    )

    const handleClear = useCallback(() => {
      if (value === undefined) {
        setInternalValue('')
      }
      onClear?.()
    }, [value, onClear])

    const iconSize = iconSizes[size]
    const positions = iconPositions[size]
    const hasValue = Boolean(currentValue)

    return (
      <div className={`relative ${fullWidth ? 'w-full' : ''}`}>
        {/* Search icon */}
        <div
          className={`pointer-events-none absolute inset-y-0 ${positions.left} flex items-center`}
        >
          {loading ? (
            <div
              className={`animate-spin rounded-full border-2 border-gray-300 border-t-primary-500 ${iconSize}`}
            />
          ) : (
            <svg
              className={`${iconSize} text-gray-400`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          )}
        </div>

        <input
          ref={ref}
          type="search"
          value={currentValue}
          onChange={handleChange}
          className={`
            block rounded-lg border border-gray-300 bg-white
            placeholder-gray-500
            transition-colors
            focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-1
            disabled:cursor-not-allowed disabled:opacity-50
            ${sizeStyles[size]}
            ${fullWidth ? 'w-full' : ''}
            ${className}
          `}
          {...props}
        />

        {/* Clear button */}
        {showClear && hasValue && (
          <button
            type="button"
            onClick={handleClear}
            className={`absolute inset-y-0 ${positions.right} flex items-center text-gray-400 hover:text-gray-600`}
            aria-label="Clear search"
          >
            <svg
              className={iconSize}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        )}
      </div>
    )
  }
)

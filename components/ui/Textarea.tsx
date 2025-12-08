import { forwardRef, type TextareaHTMLAttributes } from 'react'

type TextareaSize = 'sm' | 'md' | 'lg'

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  /** Textarea label */
  label?: string
  /** Error message to display */
  error?: string
  /** Helper text below textarea */
  helperText?: string
  /** Size variant */
  size?: TextareaSize
  /** Full width */
  fullWidth?: boolean
  /** Auto-resize based on content */
  autoResize?: boolean
}

const sizeStyles: Record<TextareaSize, string> = {
  sm: 'px-3 py-1.5 text-sm min-h-[80px]',
  md: 'px-4 py-2 text-sm min-h-[100px]',
  lg: 'px-4 py-3 text-base min-h-[120px]',
}

/**
 * Textarea component with label, error, and helper text support
 */
export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  function Textarea(
    {
      label,
      error,
      helperText,
      size = 'md',
      fullWidth = false,
      autoResize = false,
      className = '',
      id,
      ...props
    },
    ref
  ) {
    const textareaId = id || `textarea-${label?.toLowerCase().replace(/\s+/g, '-')}`

    const baseStyles =
      'block rounded-lg border bg-white transition-colors focus:outline-none focus:ring-2 focus:ring-offset-1 disabled:cursor-not-allowed disabled:opacity-50 resize-y'

    const stateStyles = error
      ? 'border-red-500 focus:border-red-500 focus:ring-red-500'
      : 'border-gray-300 focus:border-primary-500 focus:ring-primary-500'

    const widthStyles = fullWidth ? 'w-full' : ''
    const resizeStyles = autoResize ? 'resize-none overflow-hidden' : ''

    return (
      <div className={`${fullWidth ? 'w-full' : ''}`}>
        {label && (
          <label
            htmlFor={textareaId}
            className="mb-1.5 block text-sm font-medium text-gray-700"
          >
            {label}
            {props.required && <span className="text-red-500 ms-0.5">*</span>}
          </label>
        )}
        <textarea
          ref={ref}
          id={textareaId}
          className={`${baseStyles} ${stateStyles} ${sizeStyles[size]} ${widthStyles} ${resizeStyles} ${className}`}
          aria-invalid={!!error}
          aria-describedby={
            error ? `${textareaId}-error` : helperText ? `${textareaId}-helper` : undefined
          }
          {...props}
        />
        {error && (
          <p id={`${textareaId}-error`} className="mt-1.5 text-sm text-red-600" role="alert">
            {error}
          </p>
        )}
        {helperText && !error && (
          <p id={`${textareaId}-helper`} className="mt-1.5 text-sm text-gray-500">
            {helperText}
          </p>
        )}
      </div>
    )
  }
)

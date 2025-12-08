import { forwardRef, type InputHTMLAttributes } from 'react'

type CheckboxSize = 'sm' | 'md' | 'lg'

interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'type'> {
  /** Checkbox label */
  label?: string
  /** Description text below label */
  description?: string
  /** Error message */
  error?: string
  /** Size variant */
  size?: CheckboxSize
}

const sizeStyles: Record<CheckboxSize, { box: string; label: string }> = {
  sm: { box: 'h-4 w-4', label: 'text-sm' },
  md: { box: 'h-5 w-5', label: 'text-sm' },
  lg: { box: 'h-6 w-6', label: 'text-base' },
}

/**
 * Checkbox component with label and description support
 */
export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  function Checkbox(
    {
      label,
      description,
      error,
      size = 'md',
      className = '',
      id,
      ...props
    },
    ref
  ) {
    const checkboxId = id || `checkbox-${label?.toLowerCase().replace(/\s+/g, '-')}`
    const { box, label: labelSize } = sizeStyles[size]

    const baseStyles =
      'rounded border-gray-300 text-primary-600 focus:ring-2 focus:ring-primary-500 focus:ring-offset-1 disabled:cursor-not-allowed disabled:opacity-50'

    const errorStyles = error ? 'border-red-500 focus:ring-red-500' : ''

    return (
      <div className={className}>
        <div className="flex items-start gap-3">
          <div className="flex h-6 items-center">
            <input
              ref={ref}
              type="checkbox"
              id={checkboxId}
              className={`${baseStyles} ${box} ${errorStyles}`}
              aria-invalid={!!error}
              aria-describedby={
                error ? `${checkboxId}-error` : description ? `${checkboxId}-description` : undefined
              }
              {...props}
            />
          </div>
          {(label || description) && (
            <div>
              {label && (
                <label
                  htmlFor={checkboxId}
                  className={`font-medium text-gray-900 ${labelSize}`}
                >
                  {label}
                  {props.required && <span className="text-red-500 ms-0.5">*</span>}
                </label>
              )}
              {description && (
                <p
                  id={`${checkboxId}-description`}
                  className="text-sm text-gray-500"
                >
                  {description}
                </p>
              )}
            </div>
          )}
        </div>
        {error && (
          <p id={`${checkboxId}-error`} className="mt-1.5 text-sm text-red-600" role="alert">
            {error}
          </p>
        )}
      </div>
    )
  }
)

/**
 * Checkbox group for multiple related checkboxes
 */
interface CheckboxGroupProps {
  /** Group label */
  label?: string
  /** Error message for the group */
  error?: string
  /** Helper text */
  helperText?: string
  /** Children checkboxes */
  children: React.ReactNode
  /** Required indicator */
  required?: boolean
}

export function CheckboxGroup({
  label,
  error,
  helperText,
  children,
  required,
}: CheckboxGroupProps) {
  return (
    <fieldset>
      {label && (
        <legend className="mb-3 text-sm font-medium text-gray-700">
          {label}
          {required && <span className="text-red-500 ms-0.5">*</span>}
        </legend>
      )}
      <div className="space-y-3">
        {children}
      </div>
      {error && (
        <p className="mt-2 text-sm text-red-600" role="alert">
          {error}
        </p>
      )}
      {helperText && !error && (
        <p className="mt-2 text-sm text-gray-500">
          {helperText}
        </p>
      )}
    </fieldset>
  )
}

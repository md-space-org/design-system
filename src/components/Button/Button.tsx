import {
  forwardRef,
  type ComponentPropsWithoutRef,
  type ReactNode,
} from 'react'

export interface ButtonProps extends ComponentPropsWithoutRef<'button'> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'destructive'
  size?: 'sm' | 'md' | 'lg'
  loading?: boolean
  fullWidth?: boolean
  leadingIcon?: ReactNode
  trailingIcon?: ReactNode
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  function Button(
    {
      variant = 'primary',
      size = 'md',
      loading,
      fullWidth,
      leadingIcon,
      trailingIcon,
      type = 'button',
      disabled,
      className = '',
      children,
      ...props
    },
    ref,
  ) {
    return (
      <button
        {...props}
        ref={ref}
        type={type}
        disabled={disabled || loading}
        aria-busy={loading || props['aria-busy']}
        className={`md-button ${className}`}
        data-variant={variant}
        data-size={size}
        data-loading={loading || undefined}
        data-full={fullWidth || undefined}
      >
        {loading ? (
          <span className="md-button-spinner" aria-hidden="true" />
        ) : (
          leadingIcon && <span aria-hidden="true">{leadingIcon}</span>
        )}
        {children}
        {trailingIcon && <span aria-hidden="true">{trailingIcon}</span>}
      </button>
    )
  },
)

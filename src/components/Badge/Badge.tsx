import { forwardRef, type ComponentPropsWithoutRef } from 'react'

export interface BadgeProps extends ComponentPropsWithoutRef<'span'> {
  tone?: 'neutral' | 'success' | 'warning' | 'danger' | 'info'
}

export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(function Badge(
  { tone = 'neutral', className = '', ...props },
  ref,
) {
  return (
    <span
      {...props}
      ref={ref}
      className={`md-badge ${className}`}
      data-tone={tone}
    />
  )
})

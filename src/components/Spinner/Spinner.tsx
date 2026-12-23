import type { ComponentPropsWithRef } from 'react'

export interface SpinnerProps extends Omit<
  ComponentPropsWithRef<'span'>,
  'children'
> {
  size?: 'sm' | 'md' | 'lg'
  label?: string
}

export function Spinner({
  size = 'md',
  label,
  className = '',
  ...props
}: SpinnerProps) {
  const name = label?.trim() || props['aria-label']?.trim()
  const named = !!(name || props['aria-labelledby'])
  return (
    <span
      {...props}
      className={`md-spinner ${className}`}
      data-size={size}
      role={named ? 'status' : undefined}
      aria-hidden={!named || undefined}
      aria-label={name}
    />
  )
}

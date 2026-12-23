import type { ComponentPropsWithRef } from 'react'
export interface StackProps extends ComponentPropsWithRef<'div'> {
  direction?: 'row' | 'column'
  gap?: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 8 | 10 | 12 | 16
}
export function Stack({
  direction = 'column',
  gap = 4,
  className = '',
  style,
  ...props
}: StackProps) {
  return (
    <div
      {...props}
      className={`md-stack ${className}`}
      style={{
        flexDirection: direction,
        gap: `var(--md-space-${gap})`,
        ...style,
      }}
    />
  )
}

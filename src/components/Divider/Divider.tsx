import type { ComponentPropsWithRef } from 'react'
export interface DividerProps extends Omit<
  ComponentPropsWithRef<'div'>,
  'children'
> {
  orientation?: 'horizontal' | 'vertical'
  decorative?: boolean
}
export function Divider({
  orientation = 'horizontal',
  decorative = false,
  className = '',
  ...props
}: DividerProps) {
  return (
    <div
      {...props}
      className={`md-divider ${className}`}
      data-orientation={orientation}
      role={decorative ? 'presentation' : 'separator'}
      aria-orientation={decorative ? undefined : orientation}
    />
  )
}

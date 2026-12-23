import type { ComponentPropsWithRef } from 'react'
import type { StackProps } from '../Stack/Stack'
export interface GridProps extends ComponentPropsWithRef<'div'> {
  minColumnWidth?: string
  gap?: StackProps['gap']
}
export function Grid({
  minColumnWidth = '16rem',
  gap = 4,
  className = '',
  style,
  ...props
}: GridProps) {
  return (
    <div
      {...props}
      className={`md-grid ${className}`}
      style={{
        gridTemplateColumns: `repeat(auto-fit, minmax(min(100%, ${minColumnWidth}), 1fr))`,
        gap: `var(--md-space-${gap})`,
        ...style,
      }}
    />
  )
}

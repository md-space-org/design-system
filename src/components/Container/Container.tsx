import type { ComponentPropsWithRef, CSSProperties } from 'react'
export interface ContainerProps extends ComponentPropsWithRef<'div'> {
  maxWidth?: CSSProperties['maxWidth']
}
export function Container({
  maxWidth = '64rem',
  style,
  className = '',
  ...props
}: ContainerProps) {
  return (
    <div
      {...props}
      className={`md-container ${className}`}
      style={{ maxWidth, ...style }}
    />
  )
}

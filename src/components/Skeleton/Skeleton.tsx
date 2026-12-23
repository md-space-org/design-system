import type { ComponentPropsWithRef, CSSProperties } from 'react'
export interface SkeletonProps extends Omit<
  ComponentPropsWithRef<'span'>,
  'children'
> {
  shape?: 'text' | 'rectangle' | 'circle'
  width?: CSSProperties['width']
  height?: CSSProperties['height']
}

export function Skeleton({
  shape = 'text',
  width,
  height,
  style,
  className = '',
  ...props
}: SkeletonProps) {
  const dimensions =
    shape === 'circle' ? { width: width ?? height } : { width, height }
  return (
    <span
      {...props}
      aria-hidden="true"
      className={`md-skeleton ${className}`}
      data-shape={shape}
      style={{ ...dimensions, ...style }}
    />
  )
}

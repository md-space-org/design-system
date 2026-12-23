import type { ComponentPropsWithRef, ReactNode } from 'react'
import type { BadgeProps } from '../Badge/Badge'

export interface AlertProps extends Omit<
  ComponentPropsWithRef<'div'>,
  'title' | 'children'
> {
  tone?: BadgeProps['tone']
  title: ReactNode
  description?: ReactNode
  action?: ReactNode
  urgent?: boolean
}

export function Alert({
  tone = 'info',
  title,
  description,
  action,
  urgent = false,
  className = '',
  ...props
}: AlertProps) {
  return (
    <div {...props} className={`md-alert ${className}`} data-tone={tone}>
      <div role={urgent ? 'alert' : 'status'}>
        <strong>{title}</strong>
        {description != null && <div>{description}</div>}
      </div>
      {action}
    </div>
  )
}

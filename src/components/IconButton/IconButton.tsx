import type { ReactElement } from 'react'
import { Button, type ButtonProps } from '../Button/Button'

export interface IconButtonProps extends Omit<
  ButtonProps,
  'children' | 'leadingIcon' | 'trailingIcon' | 'fullWidth'
> {
  icon: ReactElement
  'aria-label': string
  ref?: React.Ref<HTMLButtonElement>
}

export function IconButton({
  icon,
  className = '',
  ...props
}: IconButtonProps) {
  if (!props['aria-label']?.trim())
    throw new Error('IconButton requer aria-label.')
  return (
    <Button
      {...props}
      className={`md-icon-button ${className}`}
      leadingIcon={icon}
    />
  )
}

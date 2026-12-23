import { forwardRef } from 'react'
import { Checkbox, type CheckboxProps } from '../Checkbox/Checkbox'
export type SwitchProps = Omit<CheckboxProps, 'indeterminate' | 'role'>
export const Switch = forwardRef<HTMLInputElement, SwitchProps>(function Switch(
  { className = '', ...props },
  ref,
) {
  return (
    <Checkbox
      {...props}
      role="switch"
      ref={ref}
      className={`md-switch ${className}`}
    />
  )
})

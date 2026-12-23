import { useField, type FieldProps } from '../Field/Field'
import {
  forwardRef,
  type ComponentPropsWithoutRef,
  type ReactNode,
} from 'react'

export interface InputProps
  extends
    Omit<ComponentPropsWithoutRef<'input'>, 'prefix' | 'size'>,
    FieldProps {
  prefix?: ReactNode
  suffix?: ReactNode
  size?: 'sm' | 'md' | 'lg'
}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  {
    label,
    description,
    error,
    prefix,
    suffix,
    id,
    size = 'md',
    className = '',
    ...props
  },
  ref,
) {
  const { messages, ...field } = useField(
    id,
    props['aria-describedby'],
    description,
    error,
  )
  return (
    <div className="md-field" data-size={size}>
      <label htmlFor={field.id}>
        {label}
        {props.required && <span aria-hidden="true"> *</span>}
      </label>
      <div
        className="md-field-control"
        data-invalid={Boolean(error) || undefined}
        data-disabled={props.disabled || undefined}
      >
        {prefix}
        <input
          {...props}
          {...field}
          className={`md-input ${className}`}
          ref={ref}
          aria-invalid={error ? true : props['aria-invalid']}
        />
        {suffix}
      </div>
      {messages}
    </div>
  )
})

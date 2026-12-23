import { forwardRef, type ComponentPropsWithoutRef } from 'react'
import { useField, type FieldProps } from '../Field/Field'
export interface SelectOption {
  value: string
  label: string
  disabled?: boolean
}
export interface SelectProps
  extends
    Omit<ComponentPropsWithoutRef<'select'>, 'children' | 'multiple' | 'size'>,
    FieldProps {
  options: readonly SelectOption[]
  placeholder?: string
}
export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  function Select(
    {
      label,
      description,
      error,
      id,
      className = '',
      options,
      placeholder,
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
      <div className="md-field">
        <label htmlFor={field.id}>
          {label}
          {props.required && <span aria-hidden="true"> *</span>}
        </label>
        <select
          {...props}
          {...field}
          ref={ref}
          aria-invalid={error ? true : props['aria-invalid']}
          data-invalid={Boolean(error) || undefined}
          data-disabled={props.disabled || undefined}
          className={`md-field-control md-select ${className}`}
        >
          {placeholder !== undefined && <option value="">{placeholder}</option>}
          {options.map((option) => (
            <option
              key={option.value}
              value={option.value}
              disabled={option.disabled}
            >
              {option.label}
            </option>
          ))}
        </select>
        {messages}
      </div>
    )
  },
)

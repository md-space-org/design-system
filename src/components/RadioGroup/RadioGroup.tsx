import { forwardRef, type ComponentPropsWithoutRef } from 'react'
import { useField, type FieldProps } from '../Field/Field'
import type { SelectOption } from '../Select/Select'
export interface RadioGroupProps
  extends
    Omit<ComponentPropsWithoutRef<'fieldset'>, 'children' | 'defaultValue'>,
    FieldProps {
  options: readonly SelectOption[]
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  required?: boolean
}
export const RadioGroup = forwardRef<HTMLFieldSetElement, RadioGroupProps>(
  function RadioGroup(
    {
      label,
      description,
      error,
      id,
      className = '',
      options,
      value,
      defaultValue,
      onValueChange,
      required,
      name,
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
      <fieldset
        {...props}
        {...field}
        aria-invalid={error ? true : props['aria-invalid']}
        ref={ref}
        className={`md-field md-radio-group ${className}`}
      >
        <legend>
          {label}
          {required && <span aria-hidden="true"> *</span>}
        </legend>
        {options.map((option) => (
          <label key={option.value} className="md-choice">
            <input
              type="radio"
              className="md-choice-input"
              name={name ?? field.id}
              disabled={option.disabled}
              required={required}
              form={props.form}
              value={option.value}
              checked={value === undefined ? undefined : value === option.value}
              defaultChecked={
                value === undefined && defaultValue !== undefined
                  ? defaultValue === option.value
                  : undefined
              }
              onChange={(event) => onValueChange?.(event.currentTarget.value)}
            />
            <span>{option.label}</span>
          </label>
        ))}
        {messages}
      </fieldset>
    )
  },
)

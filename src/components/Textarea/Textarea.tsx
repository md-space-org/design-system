import { forwardRef, type ComponentPropsWithoutRef } from 'react'
import { useField, type FieldProps } from '../Field/Field'
export interface TextareaProps
  extends ComponentPropsWithoutRef<'textarea'>, FieldProps {}
export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  function Textarea(
    { label, description, error, id, className = '', rows = 4, ...props },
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
        <textarea
          {...props}
          {...field}
          ref={ref}
          rows={rows}
          aria-invalid={error ? true : props['aria-invalid']}
          data-invalid={Boolean(error) || undefined}
          data-disabled={props.disabled || undefined}
          className={`md-field-control md-textarea ${className}`}
        />
        {messages}
      </div>
    )
  },
)

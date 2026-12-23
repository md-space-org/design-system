import {
  forwardRef,
  useRef,
  useImperativeHandle,
  useEffect,
  type ComponentPropsWithoutRef,
} from 'react'
import { useField, type FieldProps } from '../Field/Field'
export interface CheckboxProps
  extends
    Omit<ComponentPropsWithoutRef<'input'>, 'children' | 'type'>,
    FieldProps {
  indeterminate?: boolean
}
export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  function Checkbox(
    {
      label,
      description,
      error,
      id,
      className = '',
      indeterminate = false,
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
    const input = useRef<HTMLInputElement>(null)
    useImperativeHandle(ref, () => input.current!, [])
    useEffect(() => {
      if (input.current) input.current.indeterminate = indeterminate
    }, [indeterminate])
    return (
      <div className="md-field">
        <label className="md-choice">
          <input
            {...props}
            {...field}
            type="checkbox"
            ref={input}
            aria-invalid={error ? true : props['aria-invalid']}
            className={`md-choice-input ${className}`}
          />
          <span>{label}</span>
        </label>
        {messages}
      </div>
    )
  },
)

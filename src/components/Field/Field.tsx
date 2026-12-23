import { useId, type ReactNode } from 'react'

export interface FieldProps {
  label: ReactNode
  description?: ReactNode
  error?: ReactNode
}
export function useField(
  id: string | undefined,
  describedBy: string | undefined,
  description: ReactNode,
  error: ReactNode,
) {
  const generated = useId()
  const field = id ?? generated
  const hint = description ? field + '-description' : undefined
  const message = error ? field + '-error' : undefined
  return {
    id: field,
    'aria-describedby':
      [describedBy, hint, message].filter(Boolean).join(' ') || undefined,
    messages: (
      <>
        {hint && <span id={hint}>{description}</span>}
        {message && (
          <span className="md-field-error" id={message}>
            {error}
          </span>
        )}
      </>
    ),
  }
}

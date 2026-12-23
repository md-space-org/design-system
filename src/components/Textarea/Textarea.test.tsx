import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { it, expect } from 'vitest'
import { Textarea } from './Textarea'
it('accepts line breaks and links the error message', async () => {
  render(<Textarea label="Notas" description="Texto" error="Revise" />)
  const control = screen.getByRole('textbox', {
    name: 'Notas',
    description: 'Texto Revise',
  }) as HTMLTextAreaElement
  await userEvent.setup().type(control, 'Um{Enter}Dois')
  expect(control.value).toBe('Um\nDois')
  expect(control.getAttribute('aria-invalid')).toBe('true')
})

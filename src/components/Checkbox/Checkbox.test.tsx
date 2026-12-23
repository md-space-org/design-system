import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { it, expect } from 'vitest'
import { Checkbox } from './Checkbox'
it('supports mixed state, label click and keyboard toggling', async () => {
  const user = userEvent.setup()
  render(<Checkbox label="Todos" indeterminate />)
  const box = screen.getByRole('checkbox', {
    name: 'Todos',
  }) as HTMLInputElement
  expect(box.indeterminate).toBe(true)
  await user.click(screen.getByText('Todos'))
  expect(box.checked).toBe(true)
  expect(box.indeterminate).toBe(false)
  await user.keyboard(' ')
  expect(box.checked).toBe(false)
})

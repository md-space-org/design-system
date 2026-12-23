import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { it, expect } from 'vitest'
import { Switch } from './Switch'
it('exposes the binary state and prevents disabled interaction', async () => {
  const user = userEvent.setup()
  const { rerender } = render(<Switch label="Notificações" />)
  await user.tab()
  await user.keyboard(' ')
  const control = screen.getByRole('switch', {
    name: 'Notificações',
    checked: true,
  })
  rerender(<Switch label="Notificações" disabled />)
  await user.click(control)
  expect(screen.getByRole('switch', { checked: true })).toBe(control)
})

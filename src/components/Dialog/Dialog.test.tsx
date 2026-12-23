import { expect, it, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Dialog } from './Dialog'

it('labels the native modal and handles open, cancel and close requests', async () => {
  const user = userEvent.setup()
  const change = vi.fn()
  const { container } = render(
    <Dialog onOpenChange={change}>
      <Dialog.Trigger>Abrir</Dialog.Trigger>
      <Dialog.Content>
        <Dialog.Title>Detalhes</Dialog.Title>
        <Dialog.Description>Dados de uso</Dialog.Description>
        <Dialog.Footer>
          <Dialog.Close>Voltar</Dialog.Close>
        </Dialog.Footer>
      </Dialog.Content>
    </Dialog>,
  )
  // jsdom lacks the native top layer. Only simulate the reflected open attribute.
  const dialog = container.querySelector('dialog')!
  dialog.showModal = vi.fn(() => {
    dialog.open = true
  })
  dialog.close = vi.fn(() => {
    dialog.open = false
  })
  const trigger = screen.getByRole('button', { name: 'Abrir' })
  await user.click(trigger)
  expect(
    screen.getByRole('dialog', {
      name: 'Detalhes',
      description: 'Dados de uso',
    }),
  ).toBe(dialog)
  expect(dialog.showModal).toHaveBeenCalledOnce()
  fireEvent(dialog, new Event('cancel', { cancelable: true }))
  expect(dialog.close).toHaveBeenCalledOnce()
  await user.click(trigger)
  await user.click(screen.getByRole('button', { name: 'Voltar' }))
  expect(change.mock.calls).toEqual([[true], [false], [true], [false]])
})

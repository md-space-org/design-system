import { it, expect, afterEach } from 'vitest'
import { render, screen, cleanup } from '@testing-library/react'
import { Input } from './Input'
import userEvent from '@testing-library/user-event'

it('links the error, description and external help to the field', () => {
  render(
    <>
      <span id="help">Ajuda</span>
      <Input
        label="Nome"
        description="Nome completo"
        error="Campo obrigatório"
        aria-describedby="help"
      />
    </>,
  )
  const input = screen.getByRole('textbox', {
    name: 'Nome',
    description: 'Ajuda Nome completo Campo obrigatório',
  })
  expect(input.getAttribute('aria-invalid')).toBe('true')
})
it('participates in native validation and form data', async () => {
  const user = userEvent.setup()
  render(
    <form aria-label="Perfil">
      <Input label="Nome" required name="name" />
    </form>,
  )
  const form = screen.getByRole('form') as HTMLFormElement
  expect(form.checkValidity()).toBe(false)
  await user.click(screen.getByText('Nome'))
  await user.keyboard('Ana')
  expect(form.checkValidity()).toBe(true)
  expect(new FormData(form).get('name')).toBe('Ana')
})
afterEach(cleanup)

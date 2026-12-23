import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { it, expect } from 'vitest'
import { Select } from './Select'
it('validates the empty option and submits the selected value', async () => {
  render(
    <form aria-label="Cadastro">
      <Select
        name="city"
        label="Cidade"
        placeholder="Escolha"
        required
        options={[{ value: 'sp', label: 'São Paulo' }]}
      />
    </form>,
  )
  const form = screen.getByRole('form') as HTMLFormElement
  expect(form.checkValidity()).toBe(false)
  await userEvent
    .setup()
    .selectOptions(screen.getByRole('combobox', { name: 'Cidade' }), 'sp')
  expect(form.checkValidity()).toBe(true)
  expect(new FormData(form).get('city')).toBe('sp')
})

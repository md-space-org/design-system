import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { it, expect } from 'vitest'
import { Input } from '../Input/Input'
import { Select } from './Select'
import { Checkbox } from '../Checkbox/Checkbox'
import { Button } from '../Button/Button'

it('validates required fields and submits the complete native form (AC-04)', async () => {
  const user = userEvent.setup()
  const submissions: Record<string, FormDataEntryValue>[] = []
  render(
    <form
      onSubmit={(event) => {
        event.preventDefault()
        submissions.push(Object.fromEntries(new FormData(event.currentTarget)))
      }}
    >
      <Input label="Nome" name="name" required />
      <Select
        label="Plano"
        name="plan"
        placeholder="Escolha"
        required
        options={[{ value: 'basic', label: 'Básico' }]}
      />
      <Checkbox name="terms" label="Aceito os termos" required />
      <Button type="submit">Continuar</Button>
    </form>,
  )
  const submit = screen.getByRole('button', { name: 'Continuar' })
  await user.click(submit)
  await user.type(screen.getByRole('textbox', { name: 'Nome' }), 'Ana')
  await user.selectOptions(
    screen.getByRole('combobox', { name: 'Plano' }),
    'basic',
  )
  await user.click(submit)
  expect(submissions).toHaveLength(0)
  await user.click(screen.getByRole('checkbox', { name: 'Aceito os termos' }))
  await user.click(submit)
  expect(submissions).toEqual([{ name: 'Ana', plan: 'basic', terms: 'on' }])
})

import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { it, expect } from 'vitest'
import { RadioGroup } from './RadioGroup'
it('keeps exactly one option selected and emits the new value', async () => {
  const changes: string[] = []
  render(
    <RadioGroup
      label="Turno"
      name="turno"
      options={[
        { value: 'am', label: 'Manhã' },
        { value: 'pm', label: 'Tarde' },
      ]}
      defaultValue="am"
      onValueChange={(value) => changes.push(value)}
    />,
  )
  expect(screen.getByRole('group', { name: 'Turno' })).toBeTruthy()
  expect(
    screen.getByRole('radio', { checked: true, name: 'Manhã' }),
  ).toBeTruthy()
  await userEvent.setup().click(screen.getByText('Tarde'))
  expect(screen.getByRole('radio', { checked: true })).toBe(
    screen.getByRole('radio', { name: 'Tarde' }),
  )
  expect(changes).toEqual(['pm'])
})

import { act } from 'react'
import { hydrateRoot } from 'react-dom/client'
import { renderToString } from 'react-dom/server'
import { expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ThemeProvider, Input, Button, Checkbox, Select } from '../src'
import { Formulario, Interacao, Retorno } from '../stories/Examples'

it('hydrates the three examples without losing ids, references or theme', async () => {
  const app = (
    <ThemeProvider theme="system" tokens={{ '--md-radius-md': '2rem' }}>
      <Formulario />
      <Interacao />
      <Retorno />
    </ThemeProvider>
  )
  const host = document.createElement('div')
  document.body.appendChild(host)
  host.innerHTML = renderToString(app)
  const before = host.querySelector('input')
  const errors: unknown[] = []
  const root = await act(async () =>
    hydrateRoot(host, app, {
      onRecoverableError: (error) => errors.push(error),
    }),
  )
  try {
    expect(errors).toEqual([])
    expect(host.querySelector('input')).toBe(before)
    expect(
      host
        .querySelector<HTMLElement>('[data-md-theme]')
        ?.style.getPropertyValue('--md-radius-md'),
    ).toBe('2rem')
    const ids = Array.from(host.querySelectorAll('[id]'), (el) => el.id)
    expect(new Set(ids).size).toBe(ids.length)
    for (const element of host.querySelectorAll(
      '[aria-describedby],[aria-labelledby],[aria-controls],label[for]',
    )) {
      for (const attr of [
        'aria-describedby',
        'aria-labelledby',
        'aria-controls',
        'for',
      ]) {
        for (const id of element.getAttribute(attr)?.split(' ') ?? [])
          expect(ids).toContain(id)
      }
    }
  } finally {
    await act(async () => root.unmount())
    host.remove()
  }
})
it('validates and serializes the native form before submission', async () => {
  const user = userEvent.setup()
  const requests: FormData[] = []
  render(
    <form
      onSubmit={(event) => {
        event.preventDefault()
        requests.push(new FormData(event.currentTarget))
      }}
    >
      <Input label="Nome" name="name" required />
      <Select
        label="Equipe"
        name="team"
        required
        placeholder="Selecione"
        options={[{ value: 'design', label: 'Design' }]}
      />
      <Checkbox label="Confirmo" name="approved" required />
      <Button type="submit">Enviar</Button>
    </form>,
  )
  const submit = screen.getByRole('button')
  await user.click(submit)
  expect(requests).toHaveLength(0)
  await user.type(screen.getByRole('textbox'), 'Ana')
  await user.selectOptions(screen.getByRole('combobox'), 'design')
  await user.click(screen.getByRole('checkbox'))
  await user.click(submit)
  expect(requests).toHaveLength(1)
  expect(Object.fromEntries(requests[0])).toEqual({
    name: 'Ana',
    team: 'design',
    approved: 'on',
  })
})

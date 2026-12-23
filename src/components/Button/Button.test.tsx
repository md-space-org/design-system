import { it, expect, afterEach } from 'vitest'
import { render, screen, cleanup } from '@testing-library/react'
import { Button } from './Button'
import { vi } from 'vitest'
import userEvent from '@testing-library/user-event'

it('submits only when requested and supports keyboard activation', async () => {
  const user = userEvent.setup()
  const submit = vi.fn()
  render(
    <form
      onSubmit={(event) => {
        event.preventDefault()
        submit()
      }}
    >
      <Button>Voltar</Button>
      <Button type="submit">Salvar</Button>
    </form>,
  )
  await user.tab()
  await user.keyboard('{Enter}')
  expect(submit).not.toHaveBeenCalled()
  await user.tab()
  await user.keyboard(' ')
  expect(submit).toHaveBeenCalledTimes(1)
})
it.each([{ loading: true }, { disabled: true }])(
  'blocks activation and keeps name with %o',
  async (props) => {
    const click = vi.fn()
    render(
      <Button {...props} onClick={click}>
        Salvar
      </Button>,
    )
    const button = screen.getByRole('button', { name: 'Salvar' })
    await userEvent.setup().click(button)
    expect(click).not.toHaveBeenCalled()
  },
)
afterEach(cleanup)

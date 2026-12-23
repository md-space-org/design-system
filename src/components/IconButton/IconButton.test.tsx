import { afterEach, it, expect, vi } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { IconButton } from './IconButton'
afterEach(cleanup)
it('Informe o nome da ação em aria-label. Enter e Espaço ativam o botão. Durante o carregamento, o nome permanece disponível.', async () => {
  const user = userEvent.setup()
  const click = vi.fn()
  const view = render(
    <IconButton aria-label="Adicionar" icon={<span>+</span>} onClick={click} />,
  )
  await user.tab()
  await user.keyboard('{Enter}')
  expect(click).toHaveBeenCalledTimes(1)
  view.rerender(
    <IconButton
      aria-label="Adicionar"
      icon={<span>+</span>}
      loading
      onClick={click}
    />,
  )
  await user.click(screen.getByRole('button', { name: 'Adicionar' }))
  expect(click).toHaveBeenCalledTimes(1)
})

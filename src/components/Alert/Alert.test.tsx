import { afterEach, it, expect } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'

import { Alert } from './Alert'
afterEach(cleanup)
it('Use urgent somente para interrupções imediatas. A ação fica fora da região anunciada.', async () => {
  const view = render(<Alert title="Salvo" action={<button>Ver</button>} />)
  expect(screen.getByRole('status').textContent).toBe('Salvo')
  view.rerender(<Alert title="Erro" urgent />)
  expect(screen.getByRole('alert').textContent).toBe('Erro')
})

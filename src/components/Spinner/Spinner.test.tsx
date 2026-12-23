import { afterEach, it, expect } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'

import { Spinner } from './Spinner'
afterEach(cleanup)
it('Informe label quando este indicador for a única mensagem de espera. Omita quando o texto já estiver visível.', async () => {
  const view = render(<Spinner label="Aguarde" />)
  expect(screen.getByRole('status', { name: 'Aguarde' })).toBeTruthy()
  view.rerender(<Spinner />)
  expect(screen.queryByRole('status')).toBeNull()
})

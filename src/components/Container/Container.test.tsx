import { afterEach, it, expect } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'

import { Container } from './Container'
afterEach(cleanup)
it('Centralize o conteúdo e limite sua largura para facilitar a leitura.', async () => {
  render(
    <Container maxWidth="32rem" role="group">
      Equipe
    </Container>,
  )
  expect(screen.getByRole('group').style.maxWidth).toBe('32rem')
})

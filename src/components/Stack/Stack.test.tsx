import { afterEach, it, expect } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'

import { Stack } from './Stack'
afterEach(cleanup)
it('Organize uma sequência na vertical ou horizontal. O valor de gap corresponde à escala de espaçamento.', async () => {
  render(
    <Stack direction="row" gap={2} role="group">
      Hoje
    </Stack>,
  )
  expect(screen.getByRole('group').style.flexDirection).toBe('row')
  expect(screen.getByRole('group').style.gap).toBe('var(--md-space-2)')
})

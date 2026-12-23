import { afterEach, it, expect } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'

import { Grid } from './Grid'
afterEach(cleanup)
it('A grade ajusta a contagem de colunas ao espaço disponível. Use uma largura mínima em rem.', async () => {
  render(
    <Grid role="group" minColumnWidth="12rem">
      Agenda
    </Grid>,
  )
  expect(screen.getByRole('group').style.gridTemplateColumns).toContain('12rem')
})

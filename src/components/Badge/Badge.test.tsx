import { it, expect, afterEach } from 'vitest'
import { render, screen, cleanup } from '@testing-library/react'
import { Badge } from './Badge'
it('conveys status via visible text without interrupting', () => {
  render(<Badge tone="danger">Falhou</Badge>)
  expect(screen.getByText('Falhou')).toBeTruthy()
  expect(screen.queryByRole('alert')).toBeNull()
})
afterEach(cleanup)

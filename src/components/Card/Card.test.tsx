import { it, expect, afterEach } from 'vitest'
import { render, screen, cleanup } from '@testing-library/react'
import { Card } from './Card'
it('exposes a heading without adding an implicit action', () => {
  render(
    <Card>
      <Card.Header>
        <Card.Title>Resumo</Card.Title>
      </Card.Header>
      <Card.Content>Texto</Card.Content>
    </Card>,
  )
  expect(screen.getByRole('heading', { name: 'Resumo' })).toBeTruthy()
  expect(screen.queryByRole('button')).toBeNull()
})
afterEach(cleanup)

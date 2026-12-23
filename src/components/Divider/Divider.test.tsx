import { afterEach, it, expect } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'

import { Divider } from './Divider'
afterEach(cleanup)
it('Separe grupos de conteúdo. Use decorative para divisões puramente visuais.', async () => {
  const view = render(<Divider orientation="vertical" />)
  expect(screen.getByRole('separator').getAttribute('aria-orientation')).toBe(
    'vertical',
  )
  view.rerender(<Divider decorative />)
  expect(screen.queryByRole('separator')).toBeNull()
})

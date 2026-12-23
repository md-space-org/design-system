import { afterEach, it, expect } from 'vitest'
import { cleanup, render } from '@testing-library/react'

import { Skeleton } from './Skeleton'
afterEach(cleanup)
it('Reserve espaço em uma região com aria-busy. Para círculos, width define o diâmetro.', async () => {
  const view = render(<Skeleton shape="circle" width={28} />)
  const el = view.container.querySelector('span')
  expect(el?.getAttribute('aria-hidden')).toBe('true')
  expect(el?.style.width).toBe('28px')
})

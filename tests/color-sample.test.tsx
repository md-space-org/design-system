import { render, screen } from '@testing-library/react'
import { expect, it } from 'vitest'
import { ColorSample } from '../stories/ColorSample'

it('includes the visible color name, value and token in the copy button name', () => {
  const { container } = render(
    <div style={{ '--md-color-primary': '#165743' } as React.CSSProperties}>
      <ColorSample name="primary" />
    </div>,
  )
  const button = screen.getByRole('button')
  const label = Array.from(button.children, (node) => node.textContent)
    .filter(Boolean)
    .join(' ')
  expect(label).toContain('primary')
  expect(label).toContain('--md-color-primary')
  expect(screen.getByRole('button', { name: label })).toBe(
    container.querySelector('button'),
  )
})

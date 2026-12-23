import { cleanup, render, screen } from '@testing-library/react'
import { renderToString } from 'react-dom/server'
import { afterEach, expect, it } from 'vitest'
import { ThemePortal, ThemeProvider, useTheme, type Theme } from './index'

afterEach(cleanup)

function Label() {
  return <span>{useTheme()}</span>
}

it('renders the system preference without reading browser state during SSR', () => {
  const html = renderToString(
    <ThemeProvider theme="system">
      <Label />
      <ThemePortal>Overlay</ThemePortal>
    </ThemeProvider>,
  )
  expect(html).toContain('data-md-theme="system"')
  expect(html).not.toContain('Overlay')
})

it('retains nested overrides and live theme changes across a portal', () => {
  const example = (theme: Theme) => (
    <ThemeProvider theme={theme} tokens={{ '--md-radius-sm': '10px' }}>
      <ThemeProvider tokens={{ '--md-color-primary': 'teal' }}>
        <ThemePortal>
          <Label />
        </ThemePortal>
      </ThemeProvider>
    </ThemeProvider>
  )

  const { container, rerender } = render(example('dark'))
  const label = screen.getByText('dark')
  expect(container.contains(label)).toBe(false)
  const scope = label.closest<HTMLElement>('[data-md-theme]')
  expect(scope?.style.getPropertyValue('--md-radius-sm')).toBe('10px')
  expect(scope?.style.getPropertyValue('--md-color-primary')).toBe('teal')

  rerender(example('light'))
  expect(
    screen
      .getByText('light')
      .closest('[data-md-theme]')
      ?.getAttribute('data-md-theme'),
  ).toBe('light')
})

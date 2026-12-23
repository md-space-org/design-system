import { readFileSync } from 'node:fs'
import { expect, it } from 'vitest'

const file = (path: string) => readFileSync(path, 'utf8')
const colors = file('src/tokens/colors.css')

function luminance(hex: string) {
  const [r, g, b] = [1, 3, 5].map((start) => {
    const channel = parseInt(hex.slice(start, start + 2), 16) / 255
    return channel <= 0.04045
      ? channel / 12.92
      : ((channel + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

for (const mode of ['dark', 'light']) {
  it('meets contrast thresholds for the ' + mode + ' palette', () => {
    const prefix = mode === 'dark' ? '--md-dark-' : '--md-color-'
    const palette = new Map(
      Array.from(
        colors.matchAll(/(--md-[\w-]+):\s*(#[0-9a-f]{6});/gi),
        (match) => [match[1], luminance(match[2])],
      ),
    )
    function check(foreground: string, background: string, min = 4.5) {
      const a = palette.get(prefix + foreground)!
      const b = palette.get(prefix + background)!
      expect(
        (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05),
        foreground + ' on ' + background,
      ).toBeGreaterThanOrEqual(min)
    }
    for (const surface of ['background', 'surface', 'surface-muted']) {
      for (const text of [
        'foreground',
        'foreground-muted',
        'primary',
        'danger',
      ])
        check(text, surface)
      for (const control of ['border-control', 'focus'])
        check(control, surface, 3)
    }
    for (const action of ['primary', 'primary-hover', 'primary-pressed'])
      check('on-primary', action)
    for (const danger of ['danger', 'danger-hover']) check('on-danger', danger)
    check('on-accent', 'accent')
    for (const status of ['info', 'danger', 'success', 'warning'])
      check(status, status + '-background')
  })
}

it('defines the tokens referenced by every component stylesheet', () => {
  const components = ['index', 'forms', 'foundation', 'interaction']
    .map((name) => file('src/components/' + name + '.css'))
    .join('\n')
  const all = components + colors + file('src/tokens/scales.css')
  const names = new Set(
    Array.from(all.matchAll(/(--md-[\w-]+)\s*:/g), (match) => match[1]),
  )
  for (const [, token] of all.matchAll(/var\((--md-[\w-]+)/g))
    expect(names.has(token), token).toBe(true)
})

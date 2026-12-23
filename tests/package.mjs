import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { gzipSync } from 'node:zlib'
import { createElement as h } from 'react'
import { renderToString } from 'react-dom/server'
import { Badge, Button, Card, Input, ThemeProvider } from '@mdspace/ui'

const entry = readFileSync(new URL(import.meta.resolve('@mdspace/ui')), 'utf8')
assert.match(entry, /^["']use client["']/)
const html = renderToString(
  h(
    ThemeProvider,
    { theme: 'dark' },
    h(
      Card,
      null,
      h(Badge, null, 'Beta'),
      h(Input, { label: 'Nome' }),
      h(Button, null, 'Salvar'),
    ),
  ),
)
for (const label of ['data-md-theme="dark"', 'Beta', 'Nome', 'Salvar'])
  assert.ok(html.includes(label))
const css = readFileSync(
  new URL(import.meta.resolve('@mdspace/ui/styles.css')),
  'utf8',
)
assert.ok(
  css.includes('.md-button') && css.includes('--md-color-primary'),
)
for (const file of ['index.js', 'styles.css']) {
  console.log(
    file,
    gzipSync(readFileSync(new URL('../dist/' + file, import.meta.url))).length,
    'bytes gzip',
  )
}

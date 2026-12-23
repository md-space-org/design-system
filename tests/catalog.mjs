import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const { entries } = JSON.parse(
  readFileSync('storybook-static/index.json', 'utf8'),
)
const pages = Object.values(entries)
const guides = pages.filter(
  (page) => page.type === 'docs' && page.title.startsWith('Componentes/'),
)
const stories = pages.filter((page) => page.type === 'story')
assert.equal(guides.length, 19)
for (const guide of guides) {
  assert.equal(guide.title.split('/').length, 3, guide.title)
  assert.ok(
    stories.some((story) => story.title === guide.title),
    guide.title,
  )
}
const home = readFileSync('stories/Inicio.stories.tsx', 'utf8')
const shortcuts = Array.from(
  home.matchAll(/'story\/([^']+)'/g),
  (match) => match[1],
)
assert.equal(shortcuts.length, 3)
for (const id of shortcuts) assert.equal(entries[id]?.type, 'story', id)
console.log(
  stories.length,
  'stories,',
  guides.length,
  'guides,',
  shortcuts.length,
  'shortcuts',
)

import { createRequire } from 'node:module'
import { JSDOM } from 'jsdom'
import fs from 'node:fs'
import assert from 'node:assert/strict'
import { setTimeout as wait } from 'node:timers/promises'
const w = new JSDOM(fs.readFileSync('preview.html', 'utf8'), {
  runScripts: 'outside-only',
}).window
const doc = w.document
// Use the same axe engine as the browser suite. jsdom cannot measure rendered contrast.
const fromPlaywright = createRequire(
  import.meta.resolve('@axe-core/playwright'),
)
// No canvas context is available to detect icon fonts in jsdom.
w.HTMLCanvasElement.prototype.getContext = () => null
w.eval(fromPlaywright('axe-core').source)
async function audit(name) {
  const result = await w.axe.run(doc, {
    runOnly: {
      type: 'tag',
      values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'],
    },
    rules: { 'color-contrast': { enabled: false } },
  })
  assert.deepEqual(
    Array.from(result.violations, (rule) => [
      rule.id,
      Array.from(rule.nodes, (n) => n.target.join(' ')),
    ]),
    [],
    name,
  )
}
w.eval(doc.querySelector('script').textContent)
await wait(100)
assert.equal(doc.querySelector('h1')?.textContent, 'md/ui')
const select = doc.querySelector('nav select')
select.value = 'dark'
select.dispatchEvent(new w.Event('change', { bubbles: true }))
await wait(20)
assert.ok(doc.querySelector('[data-md-theme="dark"]'))
for (const button of doc.querySelectorAll('nav button')) {
  button.click()
  await wait(20)
  assert.equal(button.getAttribute('aria-pressed'), 'true')
  assert.ok(doc.querySelector('main').textContent.length)
  await audit(button.textContent)
}

const nav = [...doc.querySelectorAll('nav button')]
nav.find((el) => el.textContent === 'Componentes').click()
await wait(30)
const items = doc.querySelectorAll('.gallery-items button')
assert.equal(items.length, 19)
let samples = 0
for (const item of items) {
  item.click()
  await wait(25)
  assert.equal(doc.querySelector('article h2')?.textContent, item.textContent)
  assert.ok(doc.querySelector('article > p')?.textContent, item.textContent)
  const states = doc.querySelectorAll('.gallery-sample')
  assert.ok(states.length > 0)
  for (const state of states)
    assert.ok(state.childElementCount > 0, item.textContent)
  await audit(item.textContent)
  samples += states.length
}
console.log(items.length, 'components,', samples, 'examples')
w.close()

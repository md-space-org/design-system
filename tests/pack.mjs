import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { mkdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

const manifest = JSON.parse(readFileSync('package.json', 'utf8'))
assert.equal(manifest.license, 'MIT')
assert.equal(manifest.name, '@mdspace/ui')
assert.equal(manifest.publishConfig.access, 'public')
assert.equal(manifest.publishConfig.tag, 'alpha')
assert.ok(!manifest.private && manifest.version.includes('-alpha.'))
const dir = 'artifacts'
mkdirSync(dir, { recursive: true })
const [pkg] = JSON.parse(
  execFileSync(
    'npm',
    ['pack', '--ignore-scripts', '--json', '--pack-destination', dir],
    { encoding: 'utf8' },
  ),
)
const files = new Set(pkg.files.map((file) => file.path))
for (const entry of [
  'package.json',
  'README.md',
  'LICENSE',
  'dist/index.d.ts',
  'dist/index.js',
  'dist/styles.css',
  'CHANGELOG.md',
  'THIRD_PARTY_LICENSES.md',
])
  assert.ok(files.has(entry), entry)
for (const file of files) {
  assert.match(
    file,
    /^(package\.json|LICENSE|(?:README|CHANGELOG|THIRD_PARTY_LICENSES)\.md|dist\/[\w./-]+\.(?:js|d\.ts|css))$/,
  )
  assert.doesNotMatch(file, /\.(stories|test|spec)\./)
}
console.log(join(dir, pkg.filename), pkg.integrity)

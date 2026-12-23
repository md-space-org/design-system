import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { mkdirSync, mkdtempSync, writeFileSync, readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { resolve, join, dirname } from 'node:path'
import { gzipSync } from 'node:zlib'
import { build } from 'vite'

mkdirSync('.local', { recursive: true })
const work = mkdtempSync(resolve('.local/packages-'))
const [pkg] = JSON.parse(
  execFileSync(
    'npm',
    ['pack', '--json', '--ignore-scripts', '--pack-destination', work],
    {
      encoding: 'utf8',
      env: { ...process.env, npm_config_cache: join(work, 'npm') },
    },
  ),
)
assert.ok(pkg.files.some((file) => file.path === 'dist/index.d.ts'))
assert.ok(!pkg.files.some((file) => file.path.startsWith('src/')))
assert.ok(pkg.files.some((file) => file.path === 'THIRD_PARTY_LICENSES.md'))
const archive = join(work, pkg.filename)
// Repack the installed peers locally so the fixture never needs registry access.
const require = createRequire(import.meta.url)
const fromReactDOM = createRequire(require.resolve('react-dom'))
const peers = ['react', 'react-dom', 'scheduler'].map((name) => {
  const path = dirname(fromReactDOM.resolve(name + '/package.json'))
  const [peer] = JSON.parse(
    execFileSync(
      'npm',
      [
        'pack',
        path,
        '--offline',
        '--ignore-scripts',
        '--json',
        '--pack-destination',
        work,
      ],
      {
        encoding: 'utf8',
        env: { ...process.env, npm_config_cache: join(work, 'npm') },
      },
    ),
  )
  return join(work, peer.filename)
})
function fixture(name, source) {
  const root = join(work, name)
  mkdirSync(root, { recursive: true })
  writeFileSync(
    join(root, 'package.json'),
    JSON.stringify({ name, private: true, type: 'module' }),
  )
  execFileSync(
    'npm',
    [
      'install',
      '--offline',
      '--no-audit',
      '--no-fund',
      '--ignore-scripts',
      '--no-save',
      ...peers,
      archive,
    ],
    { cwd: root, env: { ...process.env, npm_config_cache: join(work, 'npm') } },
  )
  execFileSync(
    process.execPath,
    [
      '--input-type=module',
      '-e',
      `
    import assert from 'node:assert/strict'
    import { pathToFileURL } from 'node:url'
    const base = pathToFileURL(process.cwd() + '/node_modules/').href
    for(const name of ['react','react-dom','scheduler','@mdspace/ui']){
      assert.ok(import.meta.resolve(name).startsWith(base),name)
    }
  `,
    ],
    { cwd: root },
  )
  writeFileSync(join(root, 'index.mjs'), source)
  return root
}
const sourceFiles = pkg.files.filter((file) => file.path.endsWith('.js'))
const licenseText = readFileSync('THIRD_PARTY_LICENSES.md', 'utf8')
const usesLucide =
  sourceFiles.some((file) =>
    readFileSync(file.path, 'utf8').includes('lucide'),
  ) ||
  Object.keys(
    JSON.parse(readFileSync('package.json', 'utf8')).dependencies ?? {},
  ).includes('lucide-react')
if (usesLucide) {
  assert.match(licenseText, /Lucide Icons and Contributors/)
  assert.match(licenseText, /Cole Bemis/)
}
const ssr = fixture(
  'ssr-pilot',
  `
import {createElement as h} from 'react'
import {renderToString} from 'react-dom/server'
import {ThemeProvider,Button,Select,Checkbox} from '@mdspace/ui'
const app=h(ThemeProvider,{theme:'dark',tokens:{'--md-radius-md':'2rem','--md-color-primary':'#123456'}},
 h('form',null,h(Select,{label:'Equipe',options:[{value:'a',label:'Design'}]}),h(Checkbox,{label:'Ativo'}),h(Button,{type:'submit'},'Enviar')))
console.log(renderToString(app))
`,
)
const html = execFileSync(process.execPath, ['index.mjs'], {
  cwd: ssr,
  encoding: 'utf8',
})
for (const value of [
  'data-md-theme="dark"',
  '--md-radius-md:2rem',
  '--md-color-primary:#123456',
  'Design',
  'Ativo',
  'Enviar',
])
  assert.ok(html.includes(value))
const root = fixture(
  'vite-pilot',
  `
import {createElement as h} from 'react'
import {Button,Input,Card,Badge} from '@mdspace/ui'
import '@mdspace/ui/styles.css'
export function Example(){
  return h(Card,null,h(Badge,null,'Beta'),h(Input,{label:'Nome'}),h(Button,null,'Salvar'))
}
`,
)
const { output } = await build({
  root,
  configFile: false,
  logLevel: 'error',
  build: {
    write: false,
    minify: true,
    rollupOptions: {
      input: join(root, 'index.mjs'),
      preserveEntrySignatures: 'strict',
      external: ['react', 'react/jsx-runtime', 'react-dom'],
    },
  },
})
const chunk = output
  .filter((file) => file.type === 'chunk')
  .map((file) => file.code)
  .join('')
const css = output
  .filter((file) => file.fileName.endsWith('.css'))
  .map((file) => file.source)
  .join('')
for (const name of ['md-dialog', 'md-tabs', 'md-switch', 'md-alert'])
  assert.ok(!chunk.includes(name), name + ' should be tree-shaken')
assert.ok(chunk.includes('md-button') && chunk.includes('Salvar'))
for (const selector of ['.md-button', '.md-dialog', '.md-switch', '.md-alert'])
  assert.ok(css.includes(selector), selector)
const result = {
  package: pkg.filename,
  jsGzip: gzipSync(chunk).length,
  cssGzip: gzipSync(css).length,
}
console.log(result)
assert.ok(result.jsGzip <= 15000 && result.cssGzip <= 35000)
writeFileSync('.local/budget.json', JSON.stringify(result, null, 2))

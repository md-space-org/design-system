import { build } from 'vite'
import tailwind from '@tailwindcss/vite'
import { writeFileSync, readFileSync } from 'node:fs'
const notices = ['react', 'react-dom', 'tailwindcss']
  .map((name) => readFileSync('node_modules/' + name + '/LICENSE', 'utf8'))
  .join('\n')

const result = await build({
  configFile: false,
  plugins: [tailwind()],
  build: { write: false, modulePreload: false },
})
const files = result.output
const html = files.find((f) => f.fileName === 'index.html').source
const css = files.find((f) => f.fileName.endsWith('.css')).source
const js = files.find((f) => f.type === 'chunk').code
writeFileSync(
  'preview.html',
  html
    .replace('</head>', () => '<!--\n' + notices + '\n-->\n</head>')
    .replace(/<link [^>]*stylesheet[^>]*>/, () => '<style>' + css + '</style>')
    .replace(/<script [^>]*><\/script>/, '')
    .replace(
      '</body>',
      () =>
        '<script type="module">' +
        js.replaceAll('</script', '<\\/script') +
        '</script></body>',
    ),
)

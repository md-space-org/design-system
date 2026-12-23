import type { Preview } from '@storybook/react-vite'
import { ThemeProvider } from '../src'
import { brand } from './brand'
import '../src/styles/index.css'
import '../stories/catalog.css'
import './canvas.css'

const preview: Preview = {
  globalTypes: {
    theme: {
      description: 'Tema do MD UI',
      toolbar: {
        icon: 'paintbrush',
        dynamicTitle: true,
        items: [
          { value: 'light', title: 'Claro' },
          { value: 'dark', title: 'Escuro' },
          { value: 'system', title: 'Sistema' },
        ],
      },
    },
  },
  initialGlobals: { theme: 'light' },
  parameters: {
    layout: 'fullscreen',
    backgrounds: { disable: true },
    docs: { theme: brand, source: { excludeDecorators: true } },
    controls: { sort: 'requiredFirst', expanded: true },
    options: {
      storySort: {
        order: [
          'Início',
          'Fundamentos',
          'Componentes',
          [
            'Ações',
            'Formulários',
            'Conteúdo',
            'Feedback',
            'Navegação',
            'Layout',
          ],
          'Exemplos',
        ],
      },
    },
  },
  decorators: [
    (Story, context) => {
      const [root, group, name] = context.title.split('/')
      const theme = context.globals.theme
      if (root !== 'Componentes')
        return (
          <ThemeProvider theme={theme} className="md-catalog">
            <main>
              <Story />
            </main>
          </ThemeProvider>
        )
      const sample = (
        <div className="fu-sample" data-component={name}>
          <Story />
        </div>
      )
      if (context.viewMode === 'docs')
        return (
          <ThemeProvider theme={theme} className="fu-inline">
            {sample}
          </ThemeProvider>
        )
      return (
        <ThemeProvider theme={theme} className="fu-page">
          <main className="fu-content">
            <header>
              <div className="fu-category">{group}</div>
              <h1>{name}</h1>
              <p>{context.parameters.docs?.description?.component}</p>
            </header>
            <section className="fu-stage" aria-label={context.name}>
              <div className="fu-caption">
                <strong>{context.name}</strong>
                <code>&lt;{name} /&gt;</code>
              </div>
              <div className="fu-surface">{sample}</div>
            </section>
          </main>
        </ThemeProvider>
      )
    },
  ],
}
export default preview

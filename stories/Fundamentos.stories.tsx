import { ColorSample } from './ColorSample'
import type { Meta } from '@storybook/react-vite'

export default { title: 'Fundamentos' } satisfies Meta

const palette = [
  'background',
  'surface',
  'surface-muted',
  'foreground',
  'foreground-muted',
  'border',
  'border-control',
  'primary',
  'primary-hover',
  'on-primary',
  'accent',
  'on-accent',
  'success',
  'warning',
  'danger',
  'info',
  'focus',
]
const sizes = ['xs', 'sm', 'md', 'lg', 'xl', '2xl', '3xl', '4xl']

export function Cores() {
  return (
    <section className="book">
      <h1>Cores semânticas</h1>
      <p>
        Escolha uma cor para copiar a variável CSS. Alterne o tema na barra
        superior. Para identificar os limites de campos, use border-control.
        Reserve border para divisórias.
      </p>
      <div className="samples">
        {palette.map((name) => (
          <ColorSample key={name} name={name} />
        ))}
      </div>
    </section>
  )
}

export function Tipografia() {
  return (
    <section className="book">
      <h1>Tipografia</h1>
      <p>
        Inter quando disponível, seguida da família sem serifa do sistema.
        Compare os pesos de 400 a 700.
      </p>
      {sizes.map((size) => (
        <div className="scale" key={size}>
          <code>--md-text-{size}</code>
          <div style={{ fontSize: `var(--md-text-${size})` }}>
            {[400, 500, 600, 700].map((weight) => (
              <span key={weight} style={{ fontWeight: weight }}>
                Aa {weight}{' '}
              </span>
            ))}
          </div>
        </div>
      ))}
    </section>
  )
}

export function Espacamento() {
  return (
    <section className="book">
      <h1>Espaçamento</h1>
      <p>As barras mostram a dimensão de cada intervalo na escala atual.</p>
      {[0, 1, 2, 3, 4, 5, 6, 8, 10, 12, 16].map((step) => (
        <div className="scale" key={step}>
          <code>--md-space-{step}</code>
          <div
            style={{
              width: `var(--md-space-${step})`,
              height: '1rem',
              background: 'var(--md-color-primary)',
            }}
          />
        </div>
      ))}
    </section>
  )
}

export function Superficies() {
  return (
    <section className="book">
      <h1>Raios e elevação</h1>
      <p>Compare os contornos e a profundidade das superfícies em cada tema.</p>
      <div className="samples">
        {['xs', 'sm', 'md', 'lg', 'xl', 'full'].map((size) => (
          <div key={size}>
            <div
              className="swatch"
              style={{ borderRadius: `var(--md-radius-${size})` }}
            />
            <code>--md-radius-{size}</code>
          </div>
        ))}
        {['sm', 'md', 'lg'].map((size) => (
          <div key={size}>
            <div
              className="swatch"
              style={{ boxShadow: `var(--md-shadow-${size})` }}
            />
            <code>--md-shadow-{size}</code>
          </div>
        ))}
      </div>
    </section>
  )
}

Espacamento.storyName = 'Espaçamento'
Superficies.storyName = 'Superfícies'

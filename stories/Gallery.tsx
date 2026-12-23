import { useState, type ComponentType } from 'react'
import { Badge, Button, Card, Input } from '../src'

type Args = Record<string, unknown>
type Example = ComponentType<Args>
interface Meta {
  component: Example
  args?: Args
  parameters?: { docs?: { description?: { component?: string } } }
}
type Story = Example | { args?: Args; render?: Example }

// The offline gallery only reads the CSF fields used by these examples.
const files = import.meta.glob<{ default: Meta } & Record<string, Story>>(
  '../src/components/*/*.stories.tsx',
  { eager: true },
)
const catalog = Object.entries(files)
  .map(([path, module]) => {
    const { default: meta, ...states } = module
    const name = path.split('/').at(-2)!
    return {
      name,
      meta,
      states: Object.entries(states).sort(
        ([a], [b]) => Number(b === 'Padrao') - Number(a === 'Padrao'),
      ),
    }
  })
  .sort((a, b) => a.name.localeCompare(b.name))

const titles: Record<string, string> = {
  Padrao: 'Padrão',
  Invalido: 'Inválido',
  ComIcones: 'Com ícones',
  Confirmacao: 'Confirmação',
  ComUnidade: 'Com unidade',
  Leitura: 'Somente leitura',
}

export function Gallery() {
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState('Button')
  const matches = catalog.filter((item) =>
    item.name.toLowerCase().includes(query.trim().toLowerCase()),
  )
  const active = matches.find((item) => item.name === selected) ?? matches[0]
  return (
    <section className="book">
      <div className="md-example-heading">
        <h1>Componentes</h1>
        <Badge>{catalog.length} componentes</Badge>
      </div>
      <div className="gallery">
        <aside>
          <Input
            type="search"
            label="Buscar componente"
            placeholder="Ex. Button"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <div className="gallery-items">
            {matches.map((item) => (
              <Button
                key={item.name}
                size="sm"
                variant={active === item ? 'secondary' : 'ghost'}
                aria-pressed={active === item}
                onClick={() => setSelected(item.name)}
              >
                {item.name}
              </Button>
            ))}
          </div>
        </aside>
        {!active ? (
          <p role="status">Nenhum resultado. Tente outro nome.</p>
        ) : (
          <article key={active.name}>
            <h2>{active.name}</h2>
            <p>{active.meta.parameters?.docs?.description?.component}</p>
            {active.states.map(([key, state]) => {
              const custom = typeof state === 'function'
              const Sample = custom
                ? state
                : (state.render ?? active.meta.component)
              const props = custom ? {} : { ...active.meta.args, ...state.args }
              return (
                <Card key={key}>
                  <h3>{titles[key] ?? key}</h3>
                  <div className="gallery-sample">
                    <Sample {...props} />
                  </div>
                </Card>
              )
            })}
          </article>
        )}
      </div>
    </section>
  )
}

import { useState } from 'react'
import type { Meta } from '@storybook/react-vite'
import { Badge, Button, Card, Input } from '../src'

export default { title: 'Início' } satisfies Meta

export function VisaoGeral({
  standalone = false,
}: { standalone?: boolean } = {}) {
  const [saved, setSaved] = useState('Jardim editorial')
  const [name, setName] = useState(saved)
  const changed = name !== saved
  const empty = !name.trim()

  return (
    <section className="book">
      <header className="md-cover">
        <div>
          <span>MD Space · Design system</span>
          <h1 aria-label="MD UI">md/ui</h1>
          <p>
            Componentes para interfaces web. Explore os fundamentos e alterne
            entre os temas claro e escuro.
          </p>
        </div>
        <svg aria-hidden="true" viewBox="0 0 160 96" fill="currentColor">
          <path d="M0 88V8h17l23 35L63 8h17v80H60V43L40 73 20 43v45Z" />
          <path
            fill="var(--md-color-accent)"
            fillRule="evenodd"
            d="M90 8h27a40 40 0 0 1 0 80H90Zm20 19v42h7a21 21 0 0 0 0-42Z"
          />
        </svg>
      </header>
      {!standalone && (
        <nav className="fu-start" aria-label="Atalhos do catálogo">
          {[
            [
              '01',
              'Fundamentos',
              'Cores, tipografia e medidas',
              'story/fundamentos--cores',
            ],
            [
              '02',
              'Componentes',
              'Variantes e propriedades',
              'story/componentes-ações-button--padrao',
            ],
            [
              '03',
              'Exemplos',
              'Um formulário completo',
              'story/exemplos--formulario',
            ],
          ].map(([index, label, detail, route]) => (
            <a key={route} target="_top" href={'./?path=/' + route}>
              <small>{index}</small>
              <strong>
                {label} <span aria-hidden="true">↗</span>
              </strong>
              <span>{detail}</span>
            </a>
          ))}
        </nav>
      )}
      <div className="md-example">
        <div>
          <h2>Componentes em ação</h2>
          <p>
            Edite o nome do projeto para testar a validação e observar como o
            estado do formulário altera as ações disponíveis.
          </p>
          <code>Card · Badge · Input · Button</code>
        </div>
        <form
          onSubmit={(event) => {
            event.preventDefault()
            if (empty) return
            setSaved(name.trim())
            setName(name.trim())
          }}
        >
          <Card>
            <Card.Header>
              <div className="md-example-heading">
                <Card.Title>Projeto</Card.Title>
                <span role="status">
                  <Badge tone={changed ? 'warning' : 'success'}>
                    {changed ? 'Alterado' : 'Salvo'}
                  </Badge>
                </span>
              </div>
              <Card.Description>
                As alterações duram até recarregar a página.
              </Card.Description>
            </Card.Header>
            <Card.Content>
              <Input
                label="Nome do projeto"
                value={name}
                required
                onChange={(event) => setName(event.currentTarget.value)}
                error={empty ? 'Informe o nome do projeto.' : undefined}
              />
            </Card.Content>
            <Card.Footer>
              <Button
                variant="ghost"
                disabled={!changed}
                onClick={() => setName(saved)}
              >
                Cancelar
              </Button>
              <Button type="submit" disabled={!changed || empty}>
                Salvar
              </Button>
            </Card.Footer>
          </Card>
        </form>
      </div>
    </section>
  )
}

VisaoGeral.storyName = 'Visão geral'

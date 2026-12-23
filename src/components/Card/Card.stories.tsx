import { useState } from 'react'
import type { Meta } from '@storybook/react-vite'
import { Card } from './Card'
import { Badge } from '../Badge/Badge'
import { Button } from '../Button/Button'
const meta = {
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Agrupe informações relacionadas usando Header, Title (h2), Description, Content e Footer. Use botões ou links explícitos para ações. Se a hierarquia exigir outro nível, forneça seu próprio título.',
      },
    },
  },
  title: 'Componentes/Conteúdo/Card',
  component: Card,
} satisfies Meta<typeof Card>
export default meta
export function Padrao() {
  const [open, setOpen] = useState(false)
  return (
    <Card style={{ maxWidth: '26rem' }}>
      <Card.Header>
        <Badge tone="info">Em revisão</Badge>
        <Card.Title>Relatório mensal</Card.Title>
        <Card.Description>Equipe editorial · Março</Card.Description>
      </Card.Header>
      <Card.Content>
        Dois comentários aguardam revisão.
        {open && (
          <ul>
            <li>Ana pediu a fonte dos dados de vendas.</li>
            <li>Caio sugeriu detalhar as metas de abril.</li>
          </ul>
        )}
      </Card.Content>
      <Card.Footer>
        <Button aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? 'Ocultar comentários' : 'Ver comentários'}
        </Button>
      </Card.Footer>
    </Card>
  )
}

Padrao.storyName = 'Padrão'

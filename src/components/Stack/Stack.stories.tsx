import { Badge } from '../Badge/Badge'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Stack } from './Stack'
const meta = {
  title: 'Componentes/Layout/Stack',
  tags: ['autodocs'],
  component: Stack,
  parameters: {
    docs: {
      description: {
        component:
          'Organize uma sequência na vertical ou horizontal. O valor de gap corresponde à escala de espaçamento.',
      },
    },
  },
  args: {
    direction: 'column',
    gap: 4,
    children: [
      <strong key="task">Revisar a capa</strong>,
      <span key="owner">Responsável · Ana Souza</span>,
      <span key="date">Entrega · Sexta-feira</span>,
    ],
  },
} satisfies Meta<typeof Stack>
export default meta
export const Padrao: StoryObj<typeof meta> = { name: 'Padrão' }
export const Etiquetas = () => (
  <Stack direction="row" gap={2}>
    <Badge>Editorial</Badge>
    <Badge tone="info">Design</Badge>
    <Badge tone="warning">Alta prioridade</Badge>
  </Stack>
)

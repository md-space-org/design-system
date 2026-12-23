import { Card } from '../Card/Card'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Grid } from './Grid'
const meta = {
  title: 'Componentes/Layout/Grid',
  tags: ['autodocs'],
  component: Grid,
  parameters: {
    docs: {
      description: {
        component:
          'A grade ajusta a contagem de colunas ao espaço disponível. Use uma largura mínima em rem.',
      },
    },
  },
  args: {
    minColumnWidth: '16rem',
    gap: 4,
    children: [
      ['Visualizações', '8.240'],
      ['Leituras completas', '3.910'],
      ['Assinaturas', '126'],
    ].map(([label, value]) => (
      <Card key={label}>
        <Card.Header>
          <Card.Description>{label}</Card.Description>
          <Card.Title>{value}</Card.Title>
        </Card.Header>
      </Card>
    )),
  },
} satisfies Meta<typeof Grid>
export default meta
export const Padrao: StoryObj<typeof meta> = { name: 'Padrão' }

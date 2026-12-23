import { Stack } from '../Stack/Stack'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Badge } from './Badge'
const tones = ['neutral', 'success', 'warning', 'danger', 'info'] as const
const meta = {
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Identifica um estado por texto. Escolha o tom segundo o significado. Para solicitar uma ação, use Button.',
      },
    },
  },
  title: 'Componentes/Conteúdo/Badge',
  component: Badge,
  args: { tone: 'success', children: 'Publicado' },
  argTypes: { tone: { control: 'select', options: tones } },
} satisfies Meta<typeof Badge>
export default meta
export const Padrao: StoryObj<typeof meta> = { name: 'Padrão' }
export const Estados = () => (
  <Stack gap={3}>
    {tones.map((tone, i) => (
      <Stack
        direction="row"
        key={tone}
        style={{ justifyContent: 'space-between', alignItems: 'center' }}
      >
        <span>
          {
            [
              'Guia de estilo',
              'Calendário editorial',
              'Entrevista',
              'Boletim semanal',
              'Capa da edição',
            ][i]
          }
        </span>
        <Badge tone={tone}>
          {
            [
              'Rascunho',
              'Publicado',
              'Aguardando aprovação',
              'Falha no envio',
              'Em revisão',
            ][i]
          }
        </Badge>
      </Stack>
    ))}
  </Stack>
)

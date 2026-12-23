import { Stack } from '../Stack/Stack'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Spinner } from './Spinner'
const meta = {
  title: 'Componentes/Feedback/Spinner',
  tags: ['autodocs'],
  component: Spinner,
  parameters: {
    docs: {
      description: {
        component:
          'Informe label quando este indicador for a única mensagem de espera. Omita quando o texto já estiver visível.',
      },
    },
  },
  args: { label: 'Carregando resultados', size: 'md' },
} satisfies Meta<typeof Spinner>
export default meta
export const Padrao: StoryObj<typeof meta> = { name: 'Padrão' }
export const Transferencias = () => (
  <Stack gap={3}>
    <div role="status">
      <Spinner size="sm" /> Preparando relatório…
    </div>
    <div role="status">
      <Spinner size="lg" /> Enviando 12 imagens…
    </div>
  </Stack>
)

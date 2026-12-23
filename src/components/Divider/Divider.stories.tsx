import { Stack } from '../Stack/Stack'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Divider } from './Divider'
const meta = {
  title: 'Componentes/Layout/Divider',
  tags: ['autodocs'],
  component: Divider,
  parameters: {
    docs: {
      description: {
        component:
          'Separe grupos de conteúdo. Use decorative para divisões puramente visuais.',
      },
    },
  },
  args: { orientation: 'horizontal', decorative: false },
} satisfies Meta<typeof Divider>
export default meta
export const Padrao: StoryObj<typeof meta> = { name: 'Padrão' }
export const Resumo = () => (
  <Stack gap={3}>
    <strong>Revisão editorial</strong>
    <Stack direction="row">
      <span>3 documentos</span>
      <Divider orientation="vertical" decorative />
      <span>12 páginas</span>
    </Stack>
    <Divider />
    <span>Entrega em 15 de março</span>
  </Stack>
)

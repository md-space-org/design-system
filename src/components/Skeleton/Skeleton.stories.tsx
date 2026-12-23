import { Stack } from '../Stack/Stack'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Skeleton } from './Skeleton'
const meta = {
  title: 'Componentes/Feedback/Skeleton',
  tags: ['autodocs'],
  component: Skeleton,
  parameters: {
    docs: {
      description: {
        component:
          'Reserve espaço em uma região com aria-busy. Para círculos, width define o diâmetro.',
      },
    },
  },
  args: { shape: 'text', width: '70%' },
} satisfies Meta<typeof Skeleton>
export default meta
export const Padrao: StoryObj<typeof meta> = { name: 'Padrão' }
export const Artigo = () => (
  <Stack role="region" aria-label="Carregando artigo" aria-busy="true">
    <Stack direction="row" style={{ alignItems: 'center' }}>
      <Skeleton shape="circle" />
      <Skeleton width="45%" />
    </Stack>
    <Skeleton shape="rectangle" height="8rem" />
    <Skeleton />
    <Skeleton width="80%" />
    <Skeleton width="55%" />
  </Stack>
)

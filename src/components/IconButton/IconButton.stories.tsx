import type { Meta, StoryObj } from '@storybook/react-vite'
import { IconButton } from './IconButton'
const meta = {
  title: 'Componentes/Ações/IconButton',
  tags: ['autodocs'],
  component: IconButton,
  parameters: {
    docs: {
      description: {
        component:
          'Informe o nome da ação em aria-label. Enter e Espaço ativam o botão. Durante o carregamento, o nome permanece disponível.',
      },
    },
  },
  args: {
    'aria-label': 'Adicionar',
    icon: <span>+</span>,
    variant: 'primary',
    size: 'md',
    loading: false,
    disabled: false,
  },
} satisfies Meta<typeof IconButton>
export default meta
export const Padrao: StoryObj<typeof meta> = { name: 'Padrão' }
export const Exemplo = () => (
  <>
    <IconButton aria-label="Salvar" loading icon={<span>+</span>} />
    <IconButton
      aria-label="Excluir"
      disabled
      variant="destructive"
      icon={<span>×</span>}
    />
  </>
)

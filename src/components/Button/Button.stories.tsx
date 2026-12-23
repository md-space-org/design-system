import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from './Button'
const variants = [
  'primary',
  'secondary',
  'outline',
  'ghost',
  'destructive',
] as const
const meta = {
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Acione comandos com clique, Enter ou Espaço. Para enviar um formulário, use type="submit". Loading mantém o rótulo e impede outra ativação. Ícones são decorativos. Informe o nome no conteúdo do botão.',
      },
    },
  },
  title: 'Componentes/Ações/Button',
  component: Button,
  args: {
    children: 'Salvar alterações',
    variant: 'primary',
    size: 'md',
    disabled: false,
    loading: false,
    fullWidth: false,
  },
  argTypes: {
    disabled: { name: 'Desabilitado', control: 'boolean' },
    loading: { name: 'Carregando', control: 'boolean' },
    fullWidth: { name: 'Largura total', control: 'boolean' },
    children: { name: 'Texto', control: 'text' },
    variant: { name: 'Variante', control: 'select', options: variants },
    size: { name: 'Tamanho', control: 'radio', options: ['sm', 'md', 'lg'] },
  },
} satisfies Meta<typeof Button>
export default meta
export const Padrao: StoryObj<typeof meta> = { name: 'Padrão' }
export const Variantes = () => (
  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
    {variants.map((variant) => (
      <Button key={variant} variant={variant}>
        {
          {
            primary: 'Salvar',
            secondary: 'Duplicar',
            outline: 'Cancelar',
            ghost: 'Voltar',
            destructive: 'Excluir',
          }[variant]
        }
      </Button>
    ))}
  </div>
)
export const Carregando = () => <Button loading>Enviar</Button>
export const Desabilitado = () => <Button disabled>Enviar</Button>
export const ComIcones = {
  name: 'Com ícones',
  render: () => (
    <Button leadingIcon="+" trailingIcon="→">
      Novo projeto
    </Button>
  ),
}

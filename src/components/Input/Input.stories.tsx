import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { Input, type InputProps } from './Input'
const meta = {
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Use para texto de uma linha. O rótulo identifica o campo, a descrição orienta e a mensagem de erro informa como corrigir. Use name para enviar no formulário. A prop error comunica o erro, mas a aplicação controla a validação adicional.',
      },
    },
  },
  title: 'Componentes/Formulários/Input',
  component: Input,
  argTypes: {
    label: { name: 'Rótulo', control: 'text' },
    description: { name: 'Descrição', control: 'text' },
    error: { name: 'Mensagem de erro', control: 'text' },
    disabled: { name: 'Desabilitado', control: 'boolean' },
    required: { name: 'Obrigatório', control: 'boolean' },
    size: { name: 'Tamanho', control: 'radio', options: ['sm', 'md', 'lg'] },
  },
  args: {
    label: 'E-mail',
    type: 'email',
    placeholder: 'nome@exemplo.com',
    description: 'Use seu endereço profissional.',
    required: true,
  },
} satisfies Meta<typeof Input>
export default meta
type Story = StoryObj<typeof meta>
export const Padrao: Story = { name: 'Padrão' }
export const Invalido: Story = {
  name: 'Inválido',
  args: { defaultValue: 'nome', error: 'Informe um e-mail válido.' },
}
export const Desabilitado: Story = { args: { disabled: true } }
export const Leitura: Story = {
  args: { readOnly: true, defaultValue: 'nome@exemplo.com' },
}
export const ComUnidade: Story = {
  name: 'Com unidade',
  args: {
    type: 'number',
    label: 'Custo mensal',
    prefix: 'R$',
    suffix: '/ mês',
    description: 'Valor em reais',
    placeholder: '0',
  },
}

export function Cadastro(args: Partial<InputProps>) {
  const [email, setEmail] = useState('')
  const [invalid, setInvalid] = useState(false)
  return (
    <Input
      {...meta.args}
      {...args}
      value={email}
      onChange={(e) => {
        setEmail(e.currentTarget.value)
        setInvalid(false)
      }}
      onBlur={(e) => setInvalid(!e.currentTarget.validity.valid)}
      error={invalid ? 'Confira o e-mail antes de continuar.' : args.error}
    />
  )
}

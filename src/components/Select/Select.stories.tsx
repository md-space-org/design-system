import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { Select, type SelectProps } from './Select'
const meta = {
  title: 'Componentes/Formulários/Select',
  component: Select,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Escolha uma opção com o seletor nativo. Forneça label, name e options com value e label. O placeholder tem valor vazio e permite validar required.',
      },
    },
  },
  argTypes: {
    label: { name: 'Rótulo', control: 'text' },
    description: { name: 'Descrição', control: 'text' },
    error: { name: 'Mensagem de erro', control: 'text' },
    disabled: { name: 'Desabilitado', control: 'boolean' },
    required: { name: 'Obrigatório', control: 'boolean' },
  },
  args: {
    label: 'Categoria',
    placeholder: 'Escolha uma categoria',
    required: true,
    options: [
      { value: 'design', label: 'Design' },
      { value: 'dev', label: 'Desenvolvimento' },
    ],
  },
} satisfies Meta<typeof Select>
export default meta
type Story = StoryObj<typeof meta>
export const Padrao: Story = { name: 'Padrão' }
export const Desabilitado: Story = { args: { disabled: true } }
export const Invalido: Story = {
  name: 'Inválido',
  args: { error: 'Escolha uma categoria.' },
}
export const Selecionado: Story = { args: { defaultValue: 'design' } }

export function Equipe(args: Partial<SelectProps>) {
  const [category, setCategory] = useState('')
  const teams: Record<string, string> = {
    design: 'Equipe de produto',
    dev: 'Equipe de engenharia',
  }
  return (
    <>
      <Select
        {...meta.args}
        {...args}
        value={category}
        onChange={(e) => setCategory(e.currentTarget.value)}
      />
      <p role="status">
        {teams[category] ??
          'Selecione a categoria para consultar a equipe responsável.'}
      </p>
    </>
  )
}

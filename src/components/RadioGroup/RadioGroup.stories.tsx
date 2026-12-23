import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { RadioGroup, type RadioGroupProps } from './RadioGroup'
const meta = {
  title: 'Componentes/Formulários/RadioGroup',
  component: RadioGroup,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Escolha uma opção entre alternativas visíveis. Use name para o envio, defaultValue para o valor inicial ou value com onValueChange para controle externo. Navegue pelas opções com as setas.',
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
    label: 'Frequência',
    options: [
      { value: 'daily', label: 'Diária' },
      { value: 'weekly', label: 'Semanal' },
    ],
  },
} satisfies Meta<typeof RadioGroup>
export default meta
type Story = StoryObj<typeof meta>
export const Padrao: Story = { name: 'Padrão' }
export const Desabilitado: Story = { args: { disabled: true } }
export const Invalido: Story = {
  name: 'Inválido',
  args: { error: 'Selecione a frequência do envio.' },
}
export const Selecionado: Story = { args: { defaultValue: 'weekly' } }

export function Relatórios(args: Partial<RadioGroupProps>) {
  const [frequency, setFrequency] = useState('weekly')
  return (
    <>
      <RadioGroup
        {...meta.args}
        {...args}
        value={frequency}
        onValueChange={setFrequency}
      />
      <p role="status">
        {frequency === 'weekly'
          ? 'Enviaremos o relatório às segundas-feiras.'
          : 'Enviaremos o relatório todos os dias.'}
      </p>
    </>
  )
}

import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { Textarea, type TextareaProps } from './Textarea'
const meta = {
  title: 'Componentes/Formulários/Textarea',
  component: Textarea,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Colete texto em várias linhas. Use rows para a altura inicial, description para instruções e error para a mensagem de validação. O usuário pode ajustar a altura.',
      },
    },
  },
  argTypes: {
    label: { name: 'Rótulo', control: 'text' },
    description: { name: 'Descrição', control: 'text' },
    error: { name: 'Mensagem de erro', control: 'text' },
    disabled: { name: 'Desabilitado', control: 'boolean' },
    required: { name: 'Obrigatório', control: 'boolean' },
    rows: {
      name: 'Linhas',
      control: { type: 'range', min: 2, max: 10, step: 1 },
    },
  },
  args: {
    label: 'Resumo',
    description: 'Descreva o projeto em poucas linhas.',
    rows: 4,
  },
} satisfies Meta<typeof Textarea>
export default meta
type Story = StoryObj<typeof meta>
export const Padrao: Story = { name: 'Padrão' }
export const Desabilitado: Story = { args: { disabled: true } }
export const Invalido: Story = {
  name: 'Inválido',
  args: { error: 'Informe o resumo do projeto.' },
}
export const Leitura: Story = {
  args: { readOnly: true, defaultValue: 'Projeto de pesquisa.' },
}

export function Contador(args: Partial<TextareaProps>) {
  const [text, setText] = useState('')
  const limit = 120
  return (
    <Textarea
      {...meta.args}
      {...args}
      value={text}
      maxLength={limit}
      onChange={(e) => setText(e.currentTarget.value)}
      description={
        <>
          {args.description ?? meta.args.description} {text.length} de {limit}{' '}
          caracteres.
        </>
      }
    />
  )
}

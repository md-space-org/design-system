import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { Checkbox, type CheckboxProps } from './Checkbox'
const meta = {
  title: 'Componentes/Formulários/Checkbox',
  component: Checkbox,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Selecione itens independentes. Alterne com Espaço ou clique no rótulo. Use indeterminate para uma seleção parcial e checked com onChange para controlar o valor.',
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
    label: 'Selecionar todos',
    description: 'Inclui os itens desta página.',
  },
} satisfies Meta<typeof Checkbox>
export default meta
type Story = StoryObj<typeof meta>
export const Padrao: Story = { name: 'Padrão' }
export const Desabilitado: Story = { args: { disabled: true } }
export const Invalido: Story = {
  name: 'Inválido',
  args: { error: 'Selecione pelo menos um arquivo.' },
}
export const Parcial: Story = { args: { indeterminate: true } }
export const Marcado: Story = { args: { defaultChecked: true } }

export function Arquivos(args: Partial<CheckboxProps>) {
  const files = ['Proposta.pdf', 'Orçamento.xlsx', 'Cronograma.pdf']
  const [selected, setSelected] = useState([files[0]])
  return (
    <>
      <Checkbox
        {...meta.args}
        {...args}
        checked={selected.length === files.length}
        indeterminate={selected.length > 0 && selected.length < files.length}
        onChange={(e) => setSelected(e.currentTarget.checked ? files : [])}
      />
      {files.map((file) => (
        <Checkbox
          key={file}
          label={file}
          disabled={args.disabled}
          checked={selected.includes(file)}
          onChange={(e) =>
            setSelected(
              e.currentTarget.checked
                ? [...selected, file]
                : selected.filter((item) => item !== file),
            )
          }
        />
      ))}
      <p role="status">
        {selected.length} de {files.length} arquivos selecionados.
      </p>
    </>
  )
}

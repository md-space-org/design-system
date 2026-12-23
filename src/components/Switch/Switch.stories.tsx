import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { Switch, type SwitchProps } from './Switch'
const meta = {
  title: 'Componentes/Formulários/Switch',
  component: Switch,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Aplique uma preferência binária. Mantenha o rótulo constante ao alternar. Aceita checked com onChange ou defaultChecked e responde à tecla Espaço.',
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
    label: 'Modo silencioso',
    description: 'Pausa as notificações sonoras.',
  },
} satisfies Meta<typeof Switch>
export default meta
type Story = StoryObj<typeof meta>
export const Padrao: Story = { name: 'Padrão' }
export const Desabilitado: Story = { args: { disabled: true } }
export const Invalido: Story = {
  name: 'Inválido',
  args: { error: 'Ative o modo silencioso para iniciar a reunião.' },
}
export const Ativado: Story = { args: { defaultChecked: true } }

export function Alertas(args: Partial<SwitchProps>) {
  const [silent, setSilent] = useState(false)
  return (
    <>
      <Switch
        {...meta.args}
        {...args}
        checked={silent}
        onChange={(e) => setSilent(e.currentTarget.checked)}
      />
      <p role="status">
        {silent ? 'Apenas avisos visuais.' : 'Avisos visuais e sonoros.'}
      </p>
    </>
  )
}

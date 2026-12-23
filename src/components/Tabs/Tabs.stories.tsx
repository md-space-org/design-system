import type { Meta, StoryObj } from '@storybook/react-vite'
import { Tabs } from './Tabs'

const meta = {
  title: 'Componentes/Navegação/Tabs',
  tags: ['autodocs'],
  component: Tabs,
  parameters: {
    docs: {
      description: {
        component:
          'Organize seções relacionadas. Nomeie List e associe cada Trigger a Content pelo mesmo value. Defina defaultValue para uma aba habilitada ou controle com value e onValueChange. Navegue com setas, Home e End. No modo manual, confirme com Espaço ou Enter.',
      },
    },
  },
  args: {
    defaultValue: 'overview',
    children: (
      <>
        <Tabs.List aria-label="Área do projeto">
          <Tabs.Trigger value="overview">Visão geral</Tabs.Trigger>
          <Tabs.Trigger value="people">Pessoas</Tabs.Trigger>
          <Tabs.Trigger value="history">Histórico</Tabs.Trigger>
        </Tabs.List>
        <Tabs.Content value="overview">
          Acompanhe o progresso das entregas.
        </Tabs.Content>
        <Tabs.Content value="people">
          Quatro pessoas têm acesso ao projeto.
        </Tabs.Content>
        <Tabs.Content value="history">
          A última atualização foi ontem.
        </Tabs.Content>
      </>
    ),
  },
} satisfies Meta<typeof Tabs>
export default meta
export const Horizontal: StoryObj<typeof meta> = {}
export const Vertical: StoryObj<typeof meta> = {
  args: { orientation: 'vertical', activationMode: 'manual' },
}

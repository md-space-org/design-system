import type { Meta, StoryObj } from '@storybook/react-vite'
import { Dialog } from './Dialog'

const meta = {
  title: 'Componentes/Navegação/Dialog',
  tags: ['autodocs'],
  component: Dialog,
  parameters: {
    docs: {
      description: {
        component:
          'Use para decisões que exigem atenção imediata. Inclua Title e uma saída explícita. O navegador direciona o foco ao primeiro controle, torna o fundo inerte e devolve o foco ao fechar. Escape solicita fechamento. Controle com open e onOpenChange ou inicialize com defaultOpen.',
      },
    },
  },
  args: {
    children: (
      <>
        <Dialog.Trigger>Revisar alterações</Dialog.Trigger>
        <Dialog.Content>
          <Dialog.Title>Aplicar alterações?</Dialog.Title>
          <Dialog.Description>
            A nova aparência ficará visível para toda a equipe.
          </Dialog.Description>
          <Dialog.Footer>
            <Dialog.Close variant="outline">Voltar</Dialog.Close>
            <Dialog.Close>Aplicar</Dialog.Close>
          </Dialog.Footer>
        </Dialog.Content>
      </>
    ),
  },
} satisfies Meta<typeof Dialog>
export default meta
export const Confirmacao: StoryObj<typeof meta> = { name: 'Confirmação' }

import { Stack } from '../Stack/Stack'
import { Button } from '../Button/Button'
import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Alert } from './Alert'
const meta = {
  title: 'Componentes/Feedback/Alert',
  tags: ['autodocs'],
  component: Alert,
  parameters: {
    docs: {
      description: {
        component:
          'Use urgent somente para interrupções imediatas. A ação fica fora da região anunciada.',
      },
    },
  },
  args: {
    title: 'Rascunho salvo',
    description: 'Continue de onde parou.',
    tone: 'success',
    urgent: false,
  },
} satisfies Meta<typeof Alert>
export default meta
export const Padrao: StoryObj<typeof meta> = { name: 'Padrão' }
export const Avisos = () => (
  <Stack gap={3}>
    <Alert
      tone="neutral"
      title="Projeto arquivado"
      description="Os arquivos continuam disponíveis para consulta."
    />
    <Alert
      tone="info"
      title="Atualização agendada"
      description="A edição ficará indisponível no sábado, das 8h às 9h."
    />
    <Alert
      tone="warning"
      title="Restam 2 GB de espaço"
      description="Remova arquivos antigos antes de enviar novos vídeos."
    />
  </Stack>
)
export function Recuperacao() {
  const [restored, setRestored] = useState(false)
  return (
    <Alert
      urgent={!restored}
      tone={restored ? 'success' : 'danger'}
      title={restored ? 'Alterações sincronizadas' : 'Falha ao salvar'}
      description={
        restored
          ? 'A equipe já pode consultar a nova versão.'
          : 'Mantenha esta aba aberta para preservar o rascunho.'
      }
      action={
        <Button
          size="sm"
          variant="outline"
          onClick={() => setRestored(!restored)}
        >
          {restored ? 'Simular falha' : 'Tentar novamente'}
        </Button>
      }
    />
  )
}

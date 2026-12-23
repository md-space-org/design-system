import { Stack } from '../Stack/Stack'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Container } from './Container'
const meta = {
  title: 'Componentes/Layout/Container',
  tags: ['autodocs'],
  component: Container,
  parameters: {
    docs: {
      description: {
        component:
          'Centralize o conteúdo e limite sua largura para facilitar a leitura.',
      },
    },
  },
  args: {
    maxWidth: '40rem',
    children: (
      <Stack gap={3}>
        <strong>Como enviar um artigo</strong>
        <span>
          Envie o texto até quinta-feira para participar da próxima edição.
          Inclua uma biografia breve e os créditos de cada imagem.
        </span>
        <span>A equipe editorial responde em até cinco dias úteis.</span>
      </Stack>
    ),
  },
} satisfies Meta<typeof Container>
export default meta
export const Padrao: StoryObj<typeof meta> = { name: 'Padrão' }
export const Estreito: StoryObj<typeof meta> = { args: { maxWidth: '22rem' } }

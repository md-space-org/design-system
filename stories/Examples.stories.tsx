import type { Meta } from '@storybook/react-vite'
import * as Examples from './Examples'

export default { title: 'Exemplos' } satisfies Meta
export const Formulario = {
  name: 'Formulário de convite',
  render: Examples.Formulario,
}
export const Interacao = {
  name: 'Arquivamento de projeto',
  render: Examples.Interacao,
}
export const Retorno = {
  name: 'Mensagens e carregamento',
  render: Examples.Retorno,
}

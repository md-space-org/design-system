import { expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Tabs } from './Tabs'

const children = (
  <>
    <Tabs.List aria-label="Projeto">
      <Tabs.Trigger value="a">Resumo</Tabs.Trigger>
      <Tabs.Trigger value="b" disabled>
        Equipe
      </Tabs.Trigger>
      <Tabs.Trigger value="c">Histórico</Tabs.Trigger>
    </Tabs.List>
    <Tabs.Content value="a">Descrição</Tabs.Content>
    <Tabs.Content value="c">Alterações</Tabs.Content>
  </>
)

it('skips disabled tabs, wraps, and links the selected panel', async () => {
  const user = userEvent.setup()
  render(<Tabs defaultValue="a">{children}</Tabs>)
  await user.tab()
  await user.keyboard('{ArrowRight}')
  const last = screen.getByRole('tab', { selected: true })
  expect(document.activeElement).toBe(last)
  expect(last.getAttribute('aria-controls')).toBe(
    screen.getByRole('tabpanel', { name: 'Histórico' }).id,
  )
  await user.keyboard('{ArrowRight}')
  expect(document.activeElement).toBe(
    screen.getByRole('tab', { name: 'Resumo' }),
  )
})

it('supports manual activation with controlled vertical tabs', async () => {
  const user = userEvent.setup()
  const change = vi.fn()
  render(
    <Tabs
      value="a"
      onValueChange={change}
      orientation="vertical"
      activationMode="manual"
    >
      {children}
    </Tabs>,
  )
  await user.tab()
  await user.keyboard('{ArrowDown}')
  expect(document.activeElement).toBe(
    screen.getByRole('tab', { name: 'Histórico' }),
  )
  expect(change).not.toHaveBeenCalled()
  await user.keyboard('{Enter}')
  expect(change).toHaveBeenCalledWith('c')
  expect(screen.getByRole('tabpanel').textContent).toBe('Descrição')
})

it('leaves the manual tablist in a single Tab and reenters on the selection', async () => {
  const user = userEvent.setup()
  render(
    <Tabs defaultValue="c" activationMode="manual">
      {children}
    </Tabs>,
  )
  await user.tab()
  await user.keyboard('{Home}')
  expect(document.activeElement).toBe(
    screen.getByRole('tab', { name: 'Resumo' }),
  )
  await user.tab()
  expect(document.activeElement).toBe(screen.getByRole('tabpanel'))
  await user.tab({ shift: true })
  expect(document.activeElement).toBe(
    screen.getByRole('tab', { name: 'Histórico' }),
  )
})

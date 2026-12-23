'use client'

import {
  createContext,
  useContext,
  useId,
  useState,
  type ComponentProps,
} from 'react'

export type TabsProps = ComponentProps<'div'> & {
  orientation?: 'horizontal' | 'vertical'
  activationMode?: 'automatic' | 'manual'
  onValueChange?: (value: string) => void
} & (
    | { value: string; defaultValue?: never }
    | { value?: never; defaultValue: string }
  )

const Context = createContext<{
  id: string
  current: string
  tabStop: string
  setFocused: (value?: string) => void
  orientation: 'horizontal' | 'vertical'
  change: (value: string) => void
  automatic: boolean
} | null>(null)

function useTabs() {
  const state = useContext(Context)
  if (!state) throw new Error('Tabs parts require a Tabs parent')
  return state
}

function Root({
  value,
  defaultValue,
  orientation = 'horizontal',
  activationMode = 'automatic',
  onValueChange,
  className = '',
  ...props
}: TabsProps) {
  const id = useId()
  const [internal, setInternal] = useState(defaultValue ?? '')
  const current = value ?? internal
  const [focused, setFocused] = useState<string>()
  function change(next: string) {
    if (next === current) return
    if (value === undefined) setInternal(next)
    onValueChange?.(next)
  }
  return (
    <Context.Provider
      value={{
        id,
        current,
        tabStop: focused ?? current,
        setFocused,
        orientation,
        change,
        automatic: activationMode === 'automatic',
      }}
    >
      <div
        {...props}
        data-orientation={orientation}
        className={`md-tabs ${className}`}
      />
    </Context.Provider>
  )
}

function List({ onKeyDown, onBlur, ...props }: ComponentProps<'div'>) {
  const { orientation, setFocused } = useTabs()
  return (
    <div
      {...props}
      role="tablist"
      aria-orientation={orientation}
      onBlur={(event) => {
        onBlur?.(event)
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused()
      }}
      onKeyDown={(event) => {
        onKeyDown?.(event)
        if (
          event.defaultPrevented ||
          event.altKey ||
          event.metaKey ||
          event.ctrlKey
        )
          return
        const list = event.currentTarget
        const enabled = Array.from(
          list.querySelectorAll<HTMLButtonElement>(
            '[role="tab"]:not(:disabled)',
          ),
        ).filter((tab) => tab.closest('[role="tablist"]') === list)
        const index = enabled.findIndex((tab) => tab === event.target)
        if (index === -1) return
        const horizontal = orientation === 'horizontal'
        const direction =
          horizontal && getComputedStyle(list).direction === 'rtl' ? -1 : 1
        let target
        switch (event.key) {
          case 'Home':
            target = 0
            break
          case 'End':
            target = enabled.length - 1
            break
          case horizontal ? 'ArrowLeft' : 'ArrowUp':
            target = index - direction
            break
          case horizontal ? 'ArrowRight' : 'ArrowDown':
            target = index + direction
            break
          default:
            return
        }
        event.preventDefault()
        enabled[(target + enabled.length) % enabled.length].focus()
      }}
    />
  )
}

function Trigger({
  value,
  onFocus,
  onClick,
  ...props
}: ComponentProps<'button'> & { value: string }) {
  const { current, id, change, automatic, tabStop, setFocused } = useTabs()
  const selected = current === value
  const suffix = encodeURIComponent(value)
  return (
    <button
      {...props}
      type="button"
      role="tab"
      id={id + '-tab-' + suffix}
      aria-controls={id + '-panel-' + suffix}
      aria-selected={selected}
      tabIndex={tabStop === value ? 0 : -1}
      onFocus={(event) => {
        setFocused(value)
        onFocus?.(event)
        if (automatic && !event.defaultPrevented) change(value)
      }}
      onClick={(event) => {
        onClick?.(event)
        if (!event.defaultPrevented) change(value)
      }}
    />
  )
}

function Content({
  value,
  ...props
}: ComponentProps<'div'> & { value: string }) {
  const { current, id } = useTabs()
  const suffix = encodeURIComponent(value)
  return (
    <div
      tabIndex={0}
      {...props}
      role="tabpanel"
      id={id + '-panel-' + suffix}
      aria-labelledby={id + '-tab-' + suffix}
      hidden={current !== value}
    />
  )
}

export const Tabs = Object.assign(Root, { List, Trigger, Content })

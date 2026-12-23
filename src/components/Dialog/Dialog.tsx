'use client'

import {
  createContext,
  useContext,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type ComponentProps,
  type ReactNode,
} from 'react'
import { Button, type ButtonProps } from '../Button/Button'

export interface DialogProps {
  children: ReactNode
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
}

const Context = createContext<{
  id: string
  open: boolean
  change: (open: boolean) => void
  described: boolean
  setDescribed: (present: boolean) => void
} | null>(null)

function useDialog() {
  const state = useContext(Context)
  if (!state) throw new Error('Dialog parts require a Dialog parent')
  return state
}

function Root({
  children,
  open,
  defaultOpen = false,
  onOpenChange,
}: DialogProps) {
  const id = useId()
  const [internal, setInternal] = useState(defaultOpen)
  const [described, setDescribed] = useState(false)
  const current = open ?? internal
  function change(next: boolean) {
    if (next === current) return
    if (open === undefined) setInternal(next)
    onOpenChange?.(next)
  }
  return (
    <Context.Provider
      value={{ id, open: current, change, described, setDescribed }}
    >
      {children}
    </Context.Provider>
  )
}

function Trigger({
  onClick,
  ...props
}: ButtonProps & Pick<ComponentProps<'button'>, 'ref'>) {
  const { id, open, change } = useDialog()
  return (
    <Button
      {...props}
      aria-haspopup="dialog"
      aria-controls={id}
      aria-expanded={open}
      onClick={(event) => {
        onClick?.(event)
        if (!event.defaultPrevented) change(true)
      }}
    />
  )
}

function Close({ onClick, ...props }: ComponentProps<typeof Button>) {
  const { change } = useDialog()
  return (
    <Button
      {...props}
      onClick={(event) => {
        onClick?.(event)
        if (!event.defaultPrevented) change(false)
      }}
    />
  )
}

function Content({
  className = '',
  onCancel,
  onClose,
  ...props
}: Omit<ComponentProps<'dialog'>, 'open' | 'ref'>) {
  const { id, open, change, described } = useDialog()
  const ref = useRef<HTMLDialogElement>(null)
  useLayoutEffect(() => {
    const node = ref.current
    if (!open || !node) return
    // Native top layer keeps the original theme, makes the background inert and restores focus.
    node.showModal()
    return () => {
      if (node.open) node.close()
    }
  }, [open])
  return (
    <dialog
      {...props}
      id={id}
      ref={ref}
      className={`md-dialog ${className}`}
      aria-labelledby={
        props['aria-labelledby'] ??
        (props['aria-label'] ? undefined : id + '-title')
      }
      aria-describedby={
        props['aria-describedby'] ??
        (described ? id + '-description' : undefined)
      }
      onCancel={(event) => {
        onCancel?.(event)
        if (event.defaultPrevented) return
        event.preventDefault()
        change(false)
      }}
      onClose={(event) => {
        if (event.currentTarget.open) return
        onClose?.(event)
        change(false)
      }}
    />
  )
}

function Title(props: ComponentProps<'h2'>) {
  return <h2 {...props} id={useDialog().id + '-title'} />
}

function Description(props: ComponentProps<'p'>) {
  const { id, setDescribed } = useDialog()
  useLayoutEffect(() => {
    setDescribed(true)
    return () => setDescribed(false)
  }, [setDescribed])
  return <p {...props} id={id + '-description'} />
}

function Footer({ className = '', ...props }: ComponentProps<'div'>) {
  return <div {...props} className={`md-dialog-footer ${className}`} />
}

export const Dialog = Object.assign(Root, {
  Trigger,
  Content,
  Title,
  Description,
  Footer,
  Close,
})

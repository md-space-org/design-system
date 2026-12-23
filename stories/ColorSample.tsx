import { useEffect, useRef, useState } from 'react'
import { useTheme } from '../src'

export function ColorSample({ name }: { name: string }) {
  const token = '--md-color-' + name
  const theme = useTheme()
  const el = useRef<HTMLButtonElement>(null)
  const [value, setValue] = useState('')
  const [notice, setNotice] = useState('')
  useEffect(() => {
    const media = window.matchMedia?.('(prefers-color-scheme: dark)')
    const read = () => {
      if (el.current)
        setValue(getComputedStyle(el.current).getPropertyValue(token).trim())
    }
    read()
    media?.addEventListener('change', read)
    return () => media?.removeEventListener('change', read)
  }, [theme, token])
  useEffect(() => {
    if (!notice) return
    const timer = window.setTimeout(() => setNotice(''), 2000)
    return () => window.clearTimeout(timer)
  }, [notice])
  return (
    <button
      type="button"
      ref={el}
      className="fu-color"
      aria-label={'Copiar var(' + token + ')'}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText('var(' + token + ')')
          setNotice('Copiado')
        } catch {
          setNotice('Copie o nome abaixo')
        }
      }}
    >
      <span className="swatch" style={{ background: 'var(' + token + ')' }} />
      <strong>{name}</strong>
      <span aria-live="polite">{notice || value}</span>
      <code>{token}</code>
    </button>
  )
}

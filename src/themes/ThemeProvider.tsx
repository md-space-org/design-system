'use client'

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type CSSProperties,
  type HTMLAttributes,
  type ReactNode,
} from 'react'
import { createPortal } from 'react-dom'

export type Theme = 'light' | 'dark' | 'system'
export type ThemeTokens = Partial<Record<`--md-${string}`, string>>
export interface ThemeProviderProps extends HTMLAttributes<HTMLDivElement> {
  theme?: Theme
  tokens?: ThemeTokens
}

interface Scope {
  theme: Theme
  tokens: ThemeTokens
}

const ThemeContext = createContext<Scope>({ theme: 'light', tokens: {} })

/** Returns the requested mode. CSS resolves system preference before hydration. */
export function useTheme(): Theme {
  return useContext(ThemeContext).theme
}

export function ThemeProvider({
  theme,
  tokens,
  style,
  children,
  ...props
}: ThemeProviderProps) {
  const parent = useContext(ThemeContext)
  const mode = theme ?? parent.theme
  const overrides = { ...parent.tokens, ...tokens }

  return (
    <ThemeContext.Provider value={{ theme: mode, tokens: overrides }}>
      <div
        {...props}
        data-md-theme={mode}
        style={{ ...style, ...overrides } as CSSProperties}
      >
        {children}
      </div>
    </ThemeContext.Provider>
  )
}

/** Pass scoped overrides through the provider's tokens prop to cross DOM boundaries. */
export function ThemePortal({ children }: { children: ReactNode }) {
  const [host, setHost] = useState<HTMLElement | null>(null)
  useEffect(() => {
    setHost(document.body)
  }, [])

  return host
    ? createPortal(<ThemeProvider>{children}</ThemeProvider>, host)
    : null
}

import { Gallery } from './Gallery'
import { Formulario, Interacao, Retorno } from './Examples'
import { useState } from 'react'
import { createRoot } from 'react-dom/client'
import { Button, ThemeProvider, type Theme } from '../src'
import '../src/styles/index.css'
import './catalog.css'
import { VisaoGeral } from './Inicio.stories'
import {
  Cores,
  Tipografia,
  Espacamento,
  Superficies,
} from './Fundamentos.stories'

const pages = {
  Início: () => <VisaoGeral standalone />,
  Componentes: Gallery,
  Formulários: Formulario,
  Interações: Interacao,
  Feedback: Retorno,
  Cores,
  Tipografia,
  Espaçamento: Espacamento,
  Superfícies: Superficies,
}
function Preview() {
  const [theme, setTheme] = useState<Theme>('light')
  const [page, setPage] = useState<keyof typeof pages>('Início')
  const Page = pages[page]
  return (
    <ThemeProvider theme={theme} className="md-catalog">
      <nav aria-label="Catálogo" className="book">
        {(Object.keys(pages) as Array<keyof typeof pages>).map((name) => (
          <Button
            key={name}
            variant={page === name ? 'primary' : 'ghost'}
            aria-pressed={name === page}
            onClick={() => setPage(name)}
          >
            {name}
          </Button>
        ))}
        <select
          aria-label="Tema"
          value={theme}
          onChange={(event) => setTheme(event.target.value as Theme)}
        >
          <option value="light">Claro</option>
          <option value="dark">Escuro</option>
          <option value="system">Sistema</option>
        </select>
      </nav>
      <main>
        <Page />
      </main>
    </ThemeProvider>
  )
}
createRoot(document.getElementById('root')!).render(<Preview />)

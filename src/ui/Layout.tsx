import type { ReactNode } from 'react'
import './ui.css'
import { vaiA } from './useHashRoute.ts'

interface LayoutProps {
  titolo: string
  // href della pagina precedente; se assente, nessun pulsante "Indietro"
  // (è il caso della Home).
  indietro?: string
  children: ReactNode
}

export function Layout({ titolo, indietro, children }: LayoutProps) {
  return (
    <div className="pagina">
      <header className="pagina-header">
        {indietro && (
          <a
            className="pulsante-indietro"
            href={indietro}
            onClick={(e) => {
              e.preventDefault()
              vaiA(indietro)
            }}
          >
            ← Indietro
          </a>
        )}
        <h1>{titolo}</h1>
      </header>
      <main>{children}</main>
    </div>
  )
}

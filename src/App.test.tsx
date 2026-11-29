import { fireEvent, render, screen } from '@testing-library/react'
import { beforeEach, describe, expect, it } from 'vitest'
import App from './App'

describe('App', () => {
  beforeEach(() => {
    window.location.hash = ''
  })

  it('mostra la home come pagina iniziale', () => {
    render(<App />)
    expect(
      screen.getByRole('heading', { name: 'Latino: esercizi sui verbi' }),
    ).toBeInTheDocument()
  })

  it('naviga da Home a Verbi a Produzione e torna indietro', async () => {
    render(<App />)

    // name + level: 1 evita l'ambiguità con la card "Verbi" della home,
    // che ha lo stesso testo ma è un h2, non il titolo della pagina (h1).
    fireEvent.click(screen.getByRole('link', { name: /verbi/i }))
    expect(
      await screen.findByRole('heading', { name: 'Verbi', level: 1 }),
    ).toBeInTheDocument()

    fireEvent.click(screen.getByRole('link', { name: /produzione/i }))
    expect(
      await screen.findByRole('heading', { name: /produzione — impostazioni/i, level: 1 }),
    ).toBeInTheDocument()

    fireEvent.click(screen.getByRole('link', { name: /indietro/i }))
    expect(
      await screen.findByRole('heading', { name: 'Verbi', level: 1 }),
    ).toBeInTheDocument()
  })

  it('naviga da Verbi a Progressi', async () => {
    render(<App />)
    fireEvent.click(screen.getByRole('link', { name: /verbi/i }))
    await screen.findByRole('heading', { name: 'Verbi', level: 1 })

    fireEvent.click(screen.getByRole('link', { name: /progressi/i }))
    expect(await screen.findByRole('heading', { name: 'Progressi', level: 1 })).toBeInTheDocument()
  })

  it('mostra l\'esercizio "Traduzione" come non disponibile', async () => {
    render(<App />)
    fireEvent.click(screen.getByRole('link', { name: /verbi/i }))
    await screen.findByRole('heading', { name: 'Verbi', level: 1 })

    expect(screen.getByText('in arrivo')).toBeInTheDocument()
    expect(screen.queryByRole('link', { name: /traduzione/i })).not.toBeInTheDocument()
  })
})

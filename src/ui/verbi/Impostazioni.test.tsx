import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Impostazioni } from './Impostazioni'

describe('Impostazioni - verbi e coniugazioni', () => {
  it('toglie dalla selezione i verbi la cui coniugazione viene despuntata', () => {
    render(<Impostazioni esercizioId="produzione" esercizioNome="Produzione" />)

    fireEvent.click(screen.getByRole('button', { name: 'Scegli verbi' }))

    const chipAmo = screen.getByRole('button', { name: 'amo' })
    fireEvent.click(chipAmo)
    expect(chipAmo).toHaveAttribute('aria-pressed', 'true')

    // Despunto la 1a coniugazione: "amo" deve sparire dall'elenco.
    fireEvent.click(screen.getByRole('button', { name: '1ª' }))
    expect(screen.queryByRole('button', { name: 'amo' })).not.toBeInTheDocument()

    // Ri-spuntando la coniugazione, "amo" torna ma non è più selezionato.
    fireEvent.click(screen.getByRole('button', { name: '1ª' }))
    expect(screen.getByRole('button', { name: 'amo' })).toHaveAttribute('aria-pressed', 'false')
  })

  it('mostra l\'elenco "Scegli verbi" raggruppato per coniugazione, con titoletti', () => {
    render(<Impostazioni esercizioId="produzione" esercizioNome="Produzione" />)

    fireEvent.click(screen.getByRole('button', { name: 'Scegli verbi' }))

    // Solo irregolare: deve apparire il suo titoletto e non quello della 1ª.
    fireEvent.click(screen.getByRole('button', { name: '1ª' }))
    fireEvent.click(screen.getByRole('button', { name: '2ª' }))
    fireEvent.click(screen.getByRole('button', { name: '3ª' }))
    fireEvent.click(screen.getByRole('button', { name: '3ª -io' }))
    fireEvent.click(screen.getByRole('button', { name: '4ª' }))

    expect(screen.getByRole('heading', { name: 'Irregolari', level: 3 })).toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: '1ª', level: 3 })).not.toBeInTheDocument()
  })
})

describe('Impostazioni - riattivazione di un modo', () => {
  it('riattiva tutti i tempi dell\'indicativo (anche quelli esclusivi) quando il modo viene ri-spuntato', () => {
    render(<Impostazioni esercizioId="produzione" esercizioNome="Produzione" />)

    // "Futuro" esiste solo per l'indicativo: togliendo il modo, scompare
    // dai tempi disponibili (e dalla selezione).
    fireEvent.click(screen.getByRole('button', { name: 'Indicativo' }))
    expect(screen.queryByRole('button', { name: 'Futuro' })).not.toBeInTheDocument()

    // Ri-attivando l'indicativo, "Futuro" torna disponibile e selezionato.
    fireEvent.click(screen.getByRole('button', { name: 'Indicativo' }))
    expect(screen.getByRole('button', { name: 'Futuro' })).toHaveAttribute('aria-pressed', 'true')
  })
})

describe('Impostazioni - preset attivo', () => {
  it('evidenzia il preset i cui filtri corrispondono esattamente a quelli correnti', () => {
    render(<Impostazioni esercizioId="produzione" esercizioNome="Produzione" />)

    // Di default tutto è selezionato: il preset "Tutto" è attivo.
    expect(screen.getByRole('button', { name: 'Tutto' })).toHaveAttribute('aria-pressed', 'true')

    fireEvent.click(screen.getByRole('button', { name: 'Presente e imperfetto' }))
    expect(screen.getByRole('button', { name: 'Presente e imperfetto' })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
    expect(screen.getByRole('button', { name: 'Tutto' })).toHaveAttribute('aria-pressed', 'false')

    // Un cambiamento manuale rompe la corrispondenza con qualsiasi preset.
    fireEvent.click(screen.getByRole('button', { name: 'Futuro' }))
    expect(screen.getByRole('button', { name: 'Presente e imperfetto' })).toHaveAttribute(
      'aria-pressed',
      'false',
    )
  })
})

import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Impostazioni } from './Impostazioni'

describe('Impostazioni - verbi e coniugazioni', () => {
  it('toglie dalla selezione i verbi la cui coniugazione viene despuntata', () => {
    render(<Impostazioni esercizioNome="Produzione" />)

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
})

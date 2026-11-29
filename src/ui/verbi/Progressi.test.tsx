import { fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { generaVerbo, verbi } from '../../modules/verbi/engine/index.ts'
import type { Forma } from '../../modules/verbi/engine/index.ts'
import { registraSessione } from '../../modules/verbi/progressi.ts'
import { leggiSessioneAttiva } from '../../modules/verbi/sessione.ts'
import { Progressi } from './Progressi.tsx'

function verbo(id: string) {
  const v = verbi.find((v) => v.id === id)
  if (!v) throw new Error(`Verbo "${id}" non trovato`)
  return v
}

function trova(forme: Forma[], modo: string, tempo: string, diatesi: string, persona: string, numero: string) {
  const f = forme.find(
    (f) =>
      f.analisi.modo === modo &&
      f.analisi.tempo === tempo &&
      f.analisi.diatesi === diatesi &&
      f.analisi.persona === persona &&
      f.analisi.numero === numero,
  )
  if (!f) throw new Error('Forma non trovata')
  return f
}

afterEach(() => {
  vi.restoreAllMocks()
})

describe('Progressi - nessun dato', () => {
  it('mostra i messaggi di assenza di dati, senza pulsanti di ripasso', () => {
    render(<Progressi />)

    expect(screen.getByText('Non hai ancora completato nessuna sessione.')).toBeInTheDocument()
    expect(screen.getAllByText('Nessun dato ancora.')).toHaveLength(2)
    expect(screen.getByText('Nessun errore da ripassare in Produzione.')).toBeInTheDocument()
    expect(screen.getByText('Nessun errore da ripassare in Riconoscimento.')).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /Ripassa/ })).not.toBeInTheDocument()
  })
})

describe('Progressi - con dati', () => {
  it('mostra lo storico e le percentuali per tempo/modo', () => {
    const amo = verbo('amo')
    const forme = generaVerbo(amo)
    const presente3sg = trova(forme, 'indicativo', 'presente', 'attiva', '3', 'singolare')

    registraSessione('produzione', [
      { analisi: presente3sg.analisi, corretta: true },
    ])

    render(<Progressi />)

    expect(screen.getByRole('heading', { name: 'Produzione' })).toBeInTheDocument()
    expect(screen.getByText('1 / 1 risposte corrette (100%)')).toBeInTheDocument()
    expect(screen.getByText('1 / 1 (100%)')).toBeInTheDocument()
  })

  it('"Ripassa" prepara una sessione di ripasso e naviga alla sessione', () => {
    const amo = verbo('amo')
    const forme = generaVerbo(amo)
    const presente3sg = trova(forme, 'indicativo', 'presente', 'attiva', '3', 'singolare')

    registraSessione('produzione', [{ analisi: presente3sg.analisi, corretta: false }])

    render(<Progressi />)
    fireEvent.click(screen.getByRole('button', { name: /Ripassa Produzione/ }))

    expect(window.location.hash).toBe('#/verbi/produzione/sessione')
    const sessione = leggiSessioneAttiva()
    expect(sessione?.tipo).toBe('ripasso')
  })
})

describe('Progressi - azzera progressi', () => {
  it('con la conferma annullata non cambia nulla', () => {
    const amo = verbo('amo')
    const forme = generaVerbo(amo)
    const presente3sg = trova(forme, 'indicativo', 'presente', 'attiva', '3', 'singolare')
    registraSessione('produzione', [{ analisi: presente3sg.analisi, corretta: true }])

    vi.spyOn(window, 'confirm').mockReturnValue(false)
    render(<Progressi />)
    fireEvent.click(screen.getByRole('button', { name: 'Azzera progressi' }))

    expect(screen.getByText('1 / 1 risposte corrette (100%)')).toBeInTheDocument()
  })

  it('con la conferma accettata svuota storico e statistiche', () => {
    const amo = verbo('amo')
    const forme = generaVerbo(amo)
    const presente3sg = trova(forme, 'indicativo', 'presente', 'attiva', '3', 'singolare')
    registraSessione('produzione', [{ analisi: presente3sg.analisi, corretta: true }])

    vi.spyOn(window, 'confirm').mockReturnValue(true)
    render(<Progressi />)
    fireEvent.click(screen.getByRole('button', { name: 'Azzera progressi' }))

    expect(screen.getByText('Non hai ancora completato nessuna sessione.')).toBeInTheDocument()
    expect(screen.getAllByText('Nessun dato ancora.')).toHaveLength(2)
  })
})

import { fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { leggiRegistroFormeDa, leggiStoricoSessioni } from '../../modules/verbi/progressi.ts'
import { avviaSessione } from '../../modules/verbi/sessione.ts'
import { Produzione } from './Produzione.tsx'

// Con Math.random sempre vicino a 1, mescola() non cambia l'ordine
// dell'array (vedi src/core/casuale.ts): il mazzo resta nell'ordine di
// persona 1sg..3pl e la prima domanda pescata (pop dell'ultimo elemento)
// è sempre la 3a plurale. Così il test sa in anticipo qual è la domanda e
// la risposta corretta, senza bisogno di leggere l'interfaccia per scoprirlo.
function sessioneDeterministica(numeroDomande: number) {
  vi.spyOn(Math, 'random').mockReturnValue(0.9999)
  avviaSessione({
    modi: ['indicativo'],
    tempi: ['presente'],
    diatesi: ['attiva'],
    coniugazioni: ['1'],
    modalitaVerbi: 'scegli',
    verbiSelezionati: ['amo'],
    numeroDomande,
  })
}

afterEach(() => {
  vi.restoreAllMocks()
})

describe('Produzione - nessuna sessione', () => {
  it('invita ad andare alle impostazioni se non è stata avviata nessuna sessione', () => {
    render(<Produzione esercizioId="produzione" esercizioNome="Produzione" />)
    expect(screen.getByText('Nessuna sessione in corso.')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Vai alle impostazioni' })).toBeInTheDocument()
  })
})

describe('Produzione - risposta corretta', () => {
  it('mostra "Corretto!" e poi il riepilogo con 1/1 risposte corrette', () => {
    sessioneDeterministica(1)
    render(<Produzione esercizioId="produzione" esercizioNome="Produzione" />)

    expect(screen.getByText(/3ª persona plurale/)).toBeInTheDocument()

    fireEvent.change(screen.getByLabelText('Risposta'), { target: { value: 'amant' } })
    fireEvent.click(screen.getByRole('button', { name: 'Conferma' }))

    expect(screen.getByText('Corretto!')).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Avanti' }))

    expect(screen.getByText('Sessione completata')).toBeInTheDocument()
    expect(screen.getByText('1 / 1 risposte corrette (100%)')).toBeInTheDocument()
  })

  it('segnala come variante una risposta giusta ma diversa dalla forma standard', () => {
    // Perfetto indicativo attivo, 3a plurale: standard "amaverunt", variante
    // accettata "amavere" (regola CLAUDE.md sulla desinenza -erunt/-ere).
    vi.spyOn(Math, 'random').mockReturnValue(0.9999)
    avviaSessione({
      modi: ['indicativo'],
      tempi: ['perfetto'],
      diatesi: ['attiva'],
      coniugazioni: ['1'],
      modalitaVerbi: 'scegli',
      verbiSelezionati: ['amo'],
      numeroDomande: 1,
    })
    render(<Produzione esercizioId="produzione" esercizioNome="Produzione" />)

    fireEvent.change(screen.getByLabelText('Risposta'), { target: { value: 'amavere' } })
    fireEvent.click(screen.getByRole('button', { name: 'Conferma' }))

    expect(screen.getByText('Corretto — variante di amaverunt')).toBeInTheDocument()
  })
})

describe('Produzione - risposta sbagliata', () => {
  it('mostra "Sbagliato", la risposta data e la forma corretta, poi conta come errore nel riepilogo', () => {
    sessioneDeterministica(1)
    render(<Produzione esercizioId="produzione" esercizioNome="Produzione" />)

    fireEvent.change(screen.getByLabelText('Risposta'), { target: { value: 'pippo' } })
    fireEvent.click(screen.getByRole('button', { name: 'Conferma' }))

    expect(screen.getByText('Sbagliato')).toBeInTheDocument()
    expect(screen.getByText('Hai scritto: pippo')).toBeInTheDocument()
    expect(screen.getByText('Risposta corretta: amant')).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Avanti' }))

    expect(screen.getByText('0 / 1 risposte corrette (0%)')).toBeInTheDocument()
    expect(screen.getByText(/hai scritto: "pippo"/)).toBeInTheDocument()
  })
})

describe('Produzione - "Non lo so"', () => {
  it('mostra la forma corretta e conta come errore, senza una risposta scritta', () => {
    sessioneDeterministica(1)
    render(<Produzione esercizioId="produzione" esercizioNome="Produzione" />)

    fireEvent.click(screen.getByRole('button', { name: 'Non lo so' }))
    expect(screen.getByText('Hai saltato questa domanda')).toBeInTheDocument()
    expect(screen.getByText('Risposta corretta: amant')).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Avanti' }))

    expect(screen.getByText('0 / 1 risposte corrette (0%)')).toBeInTheDocument()
    expect(screen.getByText(/hai scelto: Non lo so/)).toBeInTheDocument()
  })
})

describe('Produzione - Invio da tastiera', () => {
  it('Invio conferma la risposta e Invio passa alla domanda successiva/riepilogo', () => {
    sessioneDeterministica(1)
    render(<Produzione esercizioId="produzione" esercizioNome="Produzione" />)

    const input = screen.getByLabelText('Risposta')
    fireEvent.change(input, { target: { value: 'amant' } })
    fireEvent.keyDown(input, { key: 'Enter' })

    expect(screen.getByText('Corretto!')).toBeInTheDocument()

    fireEvent.keyDown(screen.getByLabelText('Risposta'), { key: 'Enter' })
    expect(screen.getByText('Sessione completata')).toBeInTheDocument()
  })
})

describe('Produzione - Conferma disabilitato a vuoto', () => {
  it('il pulsante "Conferma" è disabilitato se il campo è vuoto', () => {
    sessioneDeterministica(1)
    render(<Produzione esercizioId="produzione" esercizioNome="Produzione" />)
    expect(screen.getByRole('button', { name: 'Conferma' })).toBeDisabled()
  })
})

describe('Produzione - Ripeti con le stesse impostazioni', () => {
  it('riparte dalla prima domanda azzerando i risultati', () => {
    sessioneDeterministica(1)
    render(<Produzione esercizioId="produzione" esercizioNome="Produzione" />)

    fireEvent.click(screen.getByRole('button', { name: 'Non lo so' }))
    fireEvent.click(screen.getByRole('button', { name: 'Avanti' }))
    expect(screen.getByText('Sessione completata')).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Ripeti con le stesse impostazioni' }))
    expect(screen.getByText(/3ª persona plurale/)).toBeInTheDocument()
  })

  it('registra una sola voce di storico per sessione, due dopo un ripeti', () => {
    sessioneDeterministica(1)
    render(<Produzione esercizioId="produzione" esercizioNome="Produzione" />)

    fireEvent.click(screen.getByRole('button', { name: 'Non lo so' }))
    fireEvent.click(screen.getByRole('button', { name: 'Avanti' }))
    expect(leggiStoricoSessioni()).toHaveLength(1)

    fireEvent.click(screen.getByRole('button', { name: 'Ripeti con le stesse impostazioni' }))
    fireEvent.click(screen.getByRole('button', { name: 'Non lo so' }))
    fireEvent.click(screen.getByRole('button', { name: 'Avanti' }))
    expect(leggiStoricoSessioni()).toHaveLength(2)
  })
})

describe('Produzione - registrazione dei progressi', () => {
  it('un errore finisce nel registro forme con corretta: false', () => {
    sessioneDeterministica(1)
    render(<Produzione esercizioId="produzione" esercizioNome="Produzione" />)

    fireEvent.click(screen.getByRole('button', { name: 'Non lo so' }))
    fireEvent.click(screen.getByRole('button', { name: 'Avanti' }))

    const registro = leggiRegistroFormeDa('produzione')
    expect(registro).toHaveLength(1)
    expect(registro[0].corretta).toBe(false)
  })
})

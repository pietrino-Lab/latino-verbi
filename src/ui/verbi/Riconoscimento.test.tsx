import { fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { leggiRegistroFormeDa, leggiStoricoSessioni } from '../../modules/verbi/progressi.ts'
import { avviaSessione } from '../../modules/verbi/sessione.ts'
import { Riconoscimento } from './Riconoscimento.tsx'

// Stesso meccanismo di Produzione.test.tsx: con Math.random sempre vicino a
// 1, mescola() non cambia l'ordine dell'array, quindi il mazzo resta
// nell'ordine di persona 1sg..3pl e la prima domanda pescata (pop
// dell'ultimo elemento) è sempre la 3a plurale ("amant").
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

function sceglieAnalisi(persona: string, numero: string, modo: string, tempo: string, diatesi: string) {
  fireEvent.click(screen.getByRole('button', { name: persona }))
  fireEvent.click(screen.getByRole('button', { name: numero }))
  fireEvent.click(screen.getByRole('button', { name: modo }))
  fireEvent.click(screen.getByRole('button', { name: tempo }))
  fireEvent.click(screen.getByRole('button', { name: diatesi }))
}

afterEach(() => {
  vi.restoreAllMocks()
})

describe('Riconoscimento - nessuna sessione', () => {
  it('invita ad andare alle impostazioni se non è stata avviata nessuna sessione', () => {
    render(<Riconoscimento esercizioId="riconoscimento" esercizioNome="Riconoscimento" />)
    expect(screen.getByText('Nessuna sessione in corso.')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Vai alle impostazioni' })).toBeInTheDocument()
  })
})

describe('Riconoscimento - risposta corretta', () => {
  it('mostra "Corretto!" e poi il riepilogo con 1/1 risposte corrette', () => {
    sessioneDeterministica(1)
    render(<Riconoscimento esercizioId="riconoscimento" esercizioNome="Riconoscimento" />)

    expect(screen.getByText('amo (amare): che forma è «amant»?')).toBeInTheDocument()

    sceglieAnalisi('3ª', 'Plurale', 'Indicativo', 'Presente', 'Attivo')
    fireEvent.click(screen.getByRole('button', { name: 'Verifica' }))

    expect(screen.getByText('Corretto!')).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Avanti' }))

    expect(screen.getByText('Sessione completata')).toBeInTheDocument()
    expect(screen.getByText('1 / 1 risposte corrette (100%)')).toBeInTheDocument()
  })
})

describe('Riconoscimento - risposta sbagliata', () => {
  it('mostra "Sbagliato" e l\'analisi scelta e corretta, poi conta come errore nel riepilogo', () => {
    sessioneDeterministica(1)
    render(<Riconoscimento esercizioId="riconoscimento" esercizioNome="Riconoscimento" />)

    sceglieAnalisi('1ª', 'Singolare', 'Congiuntivo', 'Perfetto', 'Passivo')
    fireEvent.click(screen.getByRole('button', { name: 'Verifica' }))

    expect(screen.getByText('Sbagliato')).toBeInTheDocument()
    expect(screen.getByText(/Hai scelto:/)).toBeInTheDocument()
    expect(screen.getByText(/Analisi corretta:/)).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Avanti' }))

    expect(screen.getByText('0 / 1 risposte corrette (0%)')).toBeInTheDocument()
  })
})

describe('Riconoscimento - "Non lo so"', () => {
  it('mostra l\'analisi corretta e conta come errore, senza una scelta fatta', () => {
    sessioneDeterministica(1)
    render(<Riconoscimento esercizioId="riconoscimento" esercizioNome="Riconoscimento" />)

    fireEvent.click(screen.getByRole('button', { name: 'Non lo so' }))
    expect(screen.getByText('Hai saltato questa domanda')).toBeInTheDocument()
    expect(screen.getByText(/Analisi corretta:/)).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Avanti' }))

    expect(screen.getByText('0 / 1 risposte corrette (0%)')).toBeInTheDocument()
    expect(screen.getByText(/hai scelto: Non lo so/)).toBeInTheDocument()
  })
})

describe('Riconoscimento - Verifica disabilitato', () => {
  it('il pulsante "Verifica" è disabilitato finché non sono scelte tutte le 5 categorie', () => {
    sessioneDeterministica(1)
    render(<Riconoscimento esercizioId="riconoscimento" esercizioNome="Riconoscimento" />)

    expect(screen.getByRole('button', { name: 'Verifica' })).toBeDisabled()

    fireEvent.click(screen.getByRole('button', { name: '3ª' }))
    fireEvent.click(screen.getByRole('button', { name: 'Plurale' }))
    fireEvent.click(screen.getByRole('button', { name: 'Indicativo' }))
    fireEvent.click(screen.getByRole('button', { name: 'Presente' }))
    expect(screen.getByRole('button', { name: 'Verifica' })).toBeDisabled()

    fireEvent.click(screen.getByRole('button', { name: 'Attivo' }))
    expect(screen.getByRole('button', { name: 'Verifica' })).not.toBeDisabled()
  })
})

describe('Riconoscimento - Ripeti con le stesse impostazioni', () => {
  it('riparte dalla prima domanda azzerando i risultati', () => {
    sessioneDeterministica(1)
    render(<Riconoscimento esercizioId="riconoscimento" esercizioNome="Riconoscimento" />)

    fireEvent.click(screen.getByRole('button', { name: 'Non lo so' }))
    fireEvent.click(screen.getByRole('button', { name: 'Avanti' }))
    expect(screen.getByText('Sessione completata')).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Ripeti con le stesse impostazioni' }))
    expect(screen.getByText('amo (amare): che forma è «amant»?')).toBeInTheDocument()
  })

  it('registra una sola voce di storico per sessione, due dopo un ripeti', () => {
    sessioneDeterministica(1)
    render(<Riconoscimento esercizioId="riconoscimento" esercizioNome="Riconoscimento" />)

    fireEvent.click(screen.getByRole('button', { name: 'Non lo so' }))
    fireEvent.click(screen.getByRole('button', { name: 'Avanti' }))
    expect(leggiStoricoSessioni()).toHaveLength(1)

    fireEvent.click(screen.getByRole('button', { name: 'Ripeti con le stesse impostazioni' }))
    fireEvent.click(screen.getByRole('button', { name: 'Non lo so' }))
    fireEvent.click(screen.getByRole('button', { name: 'Avanti' }))
    expect(leggiStoricoSessioni()).toHaveLength(2)
  })
})

describe('Riconoscimento - registrazione dei progressi', () => {
  it('un errore finisce nel registro forme con corretta: false', () => {
    sessioneDeterministica(1)
    render(<Riconoscimento esercizioId="riconoscimento" esercizioNome="Riconoscimento" />)

    fireEvent.click(screen.getByRole('button', { name: 'Non lo so' }))
    fireEvent.click(screen.getByRole('button', { name: 'Avanti' }))

    const registro = leggiRegistroFormeDa('riconoscimento')
    expect(registro).toHaveLength(1)
    expect(registro[0].corretta).toBe(false)
  })
})

describe('Riconoscimento - forma ambigua', () => {
  it('su "regam" un\'analisi alternativa (congiuntivo presente) conta come corretta e la correzione elenca entrambe', () => {
    vi.spyOn(Math, 'random').mockReturnValue(0.9999)
    avviaSessione({
      modi: ['indicativo'],
      tempi: ['futuro'],
      diatesi: ['attiva'],
      coniugazioni: ['3'],
      modalitaVerbi: 'scegli',
      verbiSelezionati: ['rego'],
      numeroDomande: 6,
    })
    render(<Riconoscimento esercizioId="riconoscimento" esercizioNome="Riconoscimento" />)

    for (let i = 0; i < 6 && !screen.queryByText(/«regam»/); i++) {
      fireEvent.click(screen.getByRole('button', { name: 'Non lo so' }))
      fireEvent.click(screen.getByRole('button', { name: 'Avanti' }))
    }
    expect(screen.getByText('rego (reggere, governare): che forma è «regam»?')).toBeInTheDocument()

    sceglieAnalisi('1ª', 'Singolare', 'Congiuntivo', 'Presente', 'Attivo')
    fireEvent.click(screen.getByRole('button', { name: 'Verifica' }))

    expect(screen.getByText('Corretto!')).toBeInTheDocument()
    expect(screen.getByText(/Analisi corrette:/)).toBeInTheDocument()
  })
})

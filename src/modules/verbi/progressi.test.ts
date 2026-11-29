import { describe, expect, it } from 'vitest'
import { generaVerbo, verbi } from './engine/index.ts'
import type { Forma } from './engine/index.ts'
import { creaRisultato as creaRisultatoProduzione } from './exercises/produzione.ts'
import { creaRisultato as creaRisultatoRiconoscimento } from './exercises/riconoscimento.ts'
import {
  azzeraProgressi,
  calcolaStatistichePerTempoModo,
  leggiFormeDaRipassare,
  leggiRegistroFormeDa,
  leggiStoricoSessioni,
  registraSessione,
  tentativiDaProduzione,
  tentativiDaRiconoscimento,
  type Tentativo,
} from './progressi.ts'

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

const amo = verbo('amo')
const forme = generaVerbo(amo)
const presente3sg = trova(forme, 'indicativo', 'presente', 'attiva', '3', 'singolare')
const imperfetto1sg = trova(forme, 'indicativo', 'imperfetto', 'attiva', '1', 'singolare')
const congiuntivoPresente2pl = trova(forme, 'congiuntivo', 'presente', 'attiva', '2', 'plurale')

describe('tentativiDaProduzione e tentativiDaRiconoscimento', () => {
  it('usano i risultati reali degli esercizi', () => {
    const rProduzione = creaRisultatoProduzione(amo, presente3sg, 'amat')
    expect(tentativiDaProduzione([rProduzione])).toEqual([{ analisi: presente3sg.analisi, corretta: true }])

    const rRiconoscimento = creaRisultatoRiconoscimento(
      { verbo: amo, forma: presente3sg },
      { persona: '3', numero: 'singolare', modo: 'indicativo', tempo: 'presente', diatesi: 'attiva' },
    )
    expect(tentativiDaRiconoscimento([rRiconoscimento])).toEqual([
      { analisi: presente3sg.analisi, corretta: true },
    ])
  })
})

describe('registraSessione e leggiRegistroFormeDa', () => {
  it('una seconda registrazione sulla stessa forma sostituisce la prima, non la duplica', () => {
    registraSessione('produzione', [{ analisi: presente3sg.analisi, corretta: false }])
    registraSessione('produzione', [{ analisi: presente3sg.analisi, corretta: true }])

    const registro = leggiRegistroFormeDa('produzione')
    expect(registro).toHaveLength(1)
    expect(registro[0].corretta).toBe(true)
  })

  it('tiene separati i registri di produzione e riconoscimento', () => {
    registraSessione('produzione', [{ analisi: presente3sg.analisi, corretta: false }])
    registraSessione('riconoscimento', [{ analisi: presente3sg.analisi, corretta: true }])

    expect(leggiRegistroFormeDa('produzione')).toHaveLength(1)
    expect(leggiRegistroFormeDa('produzione')[0].corretta).toBe(false)
    expect(leggiRegistroFormeDa('riconoscimento')).toHaveLength(1)
    expect(leggiRegistroFormeDa('riconoscimento')[0].corretta).toBe(true)
  })
})

describe('leggiStoricoSessioni', () => {
  it('accoda una voce coerente con i tentativi passati', () => {
    const tentativi: Tentativo[] = [
      { analisi: presente3sg.analisi, corretta: true },
      { analisi: imperfetto1sg.analisi, corretta: false },
    ]
    registraSessione('produzione', tentativi)

    const storico = leggiStoricoSessioni()
    expect(storico).toHaveLength(1)
    expect(storico[0]).toMatchObject({ esercizioId: 'produzione', totale: 2, corrette: 1 })
  })

  it('tronca lo storico alle ultime 200 sessioni', () => {
    for (let i = 0; i < 205; i++) {
      registraSessione('produzione', [{ analisi: presente3sg.analisi, corretta: true }])
    }
    expect(leggiStoricoSessioni()).toHaveLength(200)
  })
})

describe('calcolaStatistichePerTempoModo', () => {
  it('aggrega per modo/tempo, incluse diatesi diverse sulla stessa cella', () => {
    const presentePassivo3sg = trova(forme, 'indicativo', 'presente', 'passiva', '3', 'singolare')
    registraSessione('produzione', [
      { analisi: presente3sg.analisi, corretta: true },
      { analisi: presentePassivo3sg.analisi, corretta: false },
      { analisi: imperfetto1sg.analisi, corretta: true },
    ])

    const statistiche = calcolaStatistichePerTempoModo('produzione')
    const presenteIndicativo = statistiche.find((c) => c.modo === 'indicativo' && c.tempo === 'presente')
    expect(presenteIndicativo).toMatchObject({ tentate: 2, corrette: 1 })

    const imperfettoIndicativo = statistiche.find((c) => c.modo === 'indicativo' && c.tempo === 'imperfetto')
    expect(imperfettoIndicativo).toMatchObject({ tentate: 1, corrette: 1 })
  })

  it('non contiene celle per combinazioni mai tentate', () => {
    registraSessione('produzione', [{ analisi: presente3sg.analisi, corretta: true }])
    const statistiche = calcolaStatistichePerTempoModo('produzione')
    expect(statistiche.find((c) => c.modo === 'congiuntivo' && c.tempo === 'perfetto')).toBeUndefined()
  })

  it('conta ogni risposta data, non solo l\'ultimo tentativo sulla forma', () => {
    // Nella stessa sessione si sbaglia prima e si indovina poi la stessa
    // forma (capita quando il mazzo si ripesca): il registro (per il
    // ripasso) tiene solo l'ultimo tentativo, ma la statistica deve
    // contare entrambe le risposte, così come il riepilogo di fine
    // sessione conterebbe 1 errore su 2 risposte, non 0 su 1.
    registraSessione('produzione', [
      { analisi: presente3sg.analisi, corretta: false },
      { analisi: presente3sg.analisi, corretta: true },
    ])

    const statistiche = calcolaStatistichePerTempoModo('produzione')
    const presenteIndicativo = statistiche.find((c) => c.modo === 'indicativo' && c.tempo === 'presente')
    expect(presenteIndicativo).toMatchObject({ tentate: 2, corrette: 1 })

    // Il registro (ripasso), invece, segue solo l'ultimo tentativo: qui è
    // stato indovinato, quindi non è più da ripassare.
    expect(leggiFormeDaRipassare('produzione')).toHaveLength(0)
  })

  it('conta le risposte anche su sessioni diverse', () => {
    registraSessione('produzione', [{ analisi: presente3sg.analisi, corretta: false }])
    registraSessione('produzione', [{ analisi: presente3sg.analisi, corretta: true }])

    const statistiche = calcolaStatistichePerTempoModo('produzione')
    const presenteIndicativo = statistiche.find((c) => c.modo === 'indicativo' && c.tempo === 'presente')
    expect(presenteIndicativo).toMatchObject({ tentate: 2, corrette: 1 })
  })
})

describe('leggiFormeDaRipassare', () => {
  it('restituisce solo le forme il cui ultimo tentativo è sbagliato', () => {
    registraSessione('produzione', [
      { analisi: presente3sg.analisi, corretta: false },
      { analisi: imperfetto1sg.analisi, corretta: true },
    ])

    const daRipassare = leggiFormeDaRipassare('produzione')
    expect(daRipassare).toHaveLength(1)
    expect(daRipassare[0].forma.analisi).toEqual(presente3sg.analisi)
  })

  it('un errore corretto successivamente esce dal ripasso', () => {
    registraSessione('produzione', [{ analisi: presente3sg.analisi, corretta: false }])
    expect(leggiFormeDaRipassare('produzione')).toHaveLength(1)
    registraSessione('produzione', [{ analisi: presente3sg.analisi, corretta: true }])
    expect(leggiFormeDaRipassare('produzione')).toHaveLength(0)
  })

  it('non mescola gli errori tra esercizi diversi', () => {
    registraSessione('produzione', [{ analisi: presente3sg.analisi, corretta: false }])
    registraSessione('riconoscimento', [{ analisi: imperfetto1sg.analisi, corretta: false }])

    expect(leggiFormeDaRipassare('produzione')).toHaveLength(1)
    expect(leggiFormeDaRipassare('riconoscimento')).toHaveLength(1)
    expect(leggiFormeDaRipassare('produzione')[0].forma.analisi).toEqual(presente3sg.analisi)
  })

  it('limita il ripasso a 30 forme', () => {
    const tentativi: Tentativo[] = forme
      .filter((f) => f.analisi.modo === 'indicativo' || f.analisi.modo === 'congiuntivo')
      .map((f) => ({ analisi: f.analisi, corretta: false }))
    expect(tentativi.length).toBeGreaterThan(30)

    registraSessione('produzione', tentativi)
    expect(leggiFormeDaRipassare('produzione').length).toBeLessThanOrEqual(30)
  })

  it('usa comunque congiuntivoPresente2pl come forma valida (sanity check sul fixture)', () => {
    registraSessione('produzione', [{ analisi: congiuntivoPresente2pl.analisi, corretta: false }])
    const daRipassare = leggiFormeDaRipassare('produzione')
    expect(daRipassare.some((f) => f.forma.analisi.modo === 'congiuntivo')).toBe(true)
  })
})

describe('azzeraProgressi', () => {
  it('svuota registro e storico', () => {
    registraSessione('produzione', [{ analisi: presente3sg.analisi, corretta: false }])
    azzeraProgressi()

    expect(leggiRegistroFormeDa('produzione')).toEqual([])
    expect(leggiStoricoSessioni()).toEqual([])
  })
})

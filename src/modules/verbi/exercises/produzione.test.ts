import { describe, expect, it, vi } from 'vitest'
import { generaVerbo, verbi } from '../engine/index.ts'
import type { Forma } from '../engine/index.ts'
import { formeCorrispondenti } from '../filtri.ts'
import { creaDomande, creaRisultato, valutaRisposta } from './produzione.ts'

// mescola è avvolta in un mock che di base si comporta come l'originale
// (importOriginal), così le domande sono normali ovunque tranne nel test
// che forza deliberatamente l'ordine delle carte per verificare la
// correzione anti-ripetizione.
vi.mock('../../../core/casuale.ts', async (importOriginal) => {
  const originale = await importOriginal<typeof import('../../../core/casuale.ts')>()
  return { mescola: vi.fn(originale.mescola) }
})
const { mescola } = await import('../../../core/casuale.ts')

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

describe('valutaRisposta', () => {
  const amo = verbo('amo')
  const forme = generaVerbo(amo)

  it('accetta la risposta giusta scritta in maiuscolo', () => {
    const presente3sg = trova(forme, 'indicativo', 'presente', 'attiva', '3', 'singolare') // amat
    expect(valutaRisposta(presente3sg, 'AMAT')).toEqual({ corretta: true, variante: false, saltata: false })
  })

  it('accetta la risposta giusta con un macron scritto dall\'utente', () => {
    const imperfetto1sg = trova(forme, 'indicativo', 'imperfetto', 'attiva', '1', 'singolare') // amabam
    expect(valutaRisposta(imperfetto1sg, 'amābam')).toEqual({ corretta: true, variante: false, saltata: false })
  })

  it('rifiuta una risposta sbagliata', () => {
    const presente3sg = trova(forme, 'indicativo', 'presente', 'attiva', '3', 'singolare')
    expect(valutaRisposta(presente3sg, 'amas')).toEqual({ corretta: false, variante: false, saltata: false })
  })

  it('"Non lo so" (risposta null) conta come errore, non come variante', () => {
    const presente3sg = trova(forme, 'indicativo', 'presente', 'attiva', '3', 'singolare')
    expect(valutaRisposta(presente3sg, null)).toEqual({ corretta: false, variante: false, saltata: true })
  })

  it('la variante "-ere" del perfetto (amavere per amaverunt) è corretta e segnalata come variante', () => {
    const perfetto3pl = trova(forme, 'indicativo', 'perfetto', 'attiva', '3', 'plurale')
    expect(perfetto3pl.standard).toBe('amaverunt')
    expect(valutaRisposta(perfetto3pl, 'amavere')).toEqual({ corretta: true, variante: true, saltata: false })
  })

  it('la variante "-re" (amabare per amabaris) è corretta e segnalata come variante', () => {
    const imperfettoPassivo2sg = trova(forme, 'indicativo', 'imperfetto', 'passiva', '2', 'singolare')
    expect(imperfettoPassivo2sg.standard).toBe('amabaris')
    expect(valutaRisposta(imperfettoPassivo2sg, 'amabare')).toEqual({ corretta: true, variante: true, saltata: false })
  })

  it('il perfetto alternativo "petii" (variante di data/verbi.json) è corretto e segnalato come variante', () => {
    const peto = verbo('peto')
    const formePeto = generaVerbo(peto)
    const perfetto1sg = trova(formePeto, 'indicativo', 'perfetto', 'attiva', '1', 'singolare')
    expect(perfetto1sg.standard).toBe('petivi')
    expect(valutaRisposta(perfetto1sg, 'petii')).toEqual({ corretta: true, variante: true, saltata: false })
  })

  it('i generi di una forma perifrastica passiva sono tutti corretti, senza essere segnalati come varianti', () => {
    const perfettoPassivo3sg = trova(forme, 'indicativo', 'perfetto', 'passiva', '3', 'singolare')
    expect(perfettoPassivo3sg.standard).toBe('amatus est')
    expect(valutaRisposta(perfettoPassivo3sg, 'amatus est')).toEqual({ corretta: true, variante: false, saltata: false })
    expect(valutaRisposta(perfettoPassivo3sg, 'amata est')).toEqual({ corretta: true, variante: false, saltata: false })
    expect(valutaRisposta(perfettoPassivo3sg, 'AMATA EST')).toEqual({ corretta: true, variante: false, saltata: false })
  })

  it('i generi restano non-variante anche nel piuccheperfetto e nel futuro anteriore passivi', () => {
    const piuccheperfettoPassivo1pl = trova(forme, 'indicativo', 'piuccheperfetto', 'passiva', '1', 'plurale')
    expect(piuccheperfettoPassivo1pl.standard).toBe('amati eramus')
    expect(valutaRisposta(piuccheperfettoPassivo1pl, 'amatae eramus')).toEqual({
      corretta: true,
      variante: false,
      saltata: false,
    })

    const futuroAnteriorePassivo2sg = trova(forme, 'indicativo', 'futuroAnteriore', 'passiva', '2', 'singolare')
    expect(valutaRisposta(futuroAnteriorePassivo2sg, futuroAnteriorePassivo2sg.accettate[1])).toEqual({
      corretta: true,
      variante: false,
      saltata: false,
    })
  })
})

describe('creaRisultato', () => {
  it('compone la domanda e distingue la variante dalla forma standard', () => {
    const amo = verbo('amo')
    const forme = generaVerbo(amo)
    const perfetto3pl = trova(forme, 'indicativo', 'perfetto', 'attiva', '3', 'plurale')

    const risultato = creaRisultato(amo, perfetto3pl, 'amavere')
    expect(risultato.corretta).toBe(true)
    expect(risultato.variante).toBe(true)
    expect(risultato.formaStandard).toBe('amaverunt')
    expect(risultato.domandaTesto).toContain('amo')
    expect(risultato.verboId).toBe('amo')
    expect(risultato.analisi).toEqual(perfetto3pl.analisi)
  })

  it('con "Non lo so" il risultato è un errore con rispostaUtente null', () => {
    const amo = verbo('amo')
    const forme = generaVerbo(amo)
    const presente3sg = trova(forme, 'indicativo', 'presente', 'attiva', '3', 'singolare')

    const risultato = creaRisultato(amo, presente3sg, null)
    expect(risultato.corretta).toBe(false)
    expect(risultato.saltata).toBe(true)
    expect(risultato.rispostaUtente).toBeNull()
  })
})

describe('creaDomande', () => {
  it('genera il numero di domande richiesto, con ripetizioni se il mazzo è più piccolo', () => {
    const amo = verbo('amo')
    const filtri = { modi: ['indicativo'] as const, tempi: ['presente'] as const, diatesi: ['attiva'] as const }
    const domande = creaDomande([amo], filtri, 10)
    expect(domande).toHaveLength(10)
    expect(domande.every((d) => d.verbo === amo)).toBe(true)
  })

  it('restituisce un mazzo vuoto se nessuna forma corrisponde ai filtri', () => {
    const sum = verbo('sum')
    const filtri = { modi: ['indicativo'] as const, tempi: ['presente'] as const, diatesi: ['passiva'] as const }
    expect(creaDomande([sum], filtri, 10)).toEqual([])
  })

  it('al cambio di mazzo, scambia la prima carta se combacia con l\'ultima appena pescata', () => {
    const amo = verbo('amo')
    const filtri = { modi: ['indicativo'] as const, tempi: ['presente'] as const, diatesi: ['attiva'] as const }
    const [a, b, c, d, e, f] = formeCorrispondenti([amo], filtri) // 6 forme, 1sg..3pl

    const mescolaMock = vi.mocked(mescola)
    // 1° mazzo: pescando dalla fine (pop) si ottiene f,e,d,c,b,a: l'ultima
    // pescata è "a".
    mescolaMock.mockImplementationOnce(() => [a, b, c, d, e, f])
    // 2° mazzo (dopo il rimescolamento): senza la correzione l'ultimo
    // elemento sarebbe di nuovo "a", cioè la stessa appena pescata.
    mescolaMock.mockImplementationOnce(() => [f, e, d, c, b, a])

    const domande = creaDomande([amo], filtri, 7)

    expect(domande[5]).toBe(a) // ultima pescata dal 1° mazzo
    expect(domande[6]).not.toBe(a) // non si ripete subito dopo il cambio mazzo
    expect(domande[6]).toBe(f) // scambiata con la prima carta del 2° mazzo
  })
})

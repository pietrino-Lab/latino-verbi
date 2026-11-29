import { describe, expect, it, vi } from 'vitest'
import { generaVerbo, verbi } from '../engine/index.ts'
import type { Forma } from '../engine/index.ts'
import { formeCorrispondenti } from '../filtri.ts'
import { analisiValide, creaDomande, creaRisultato, scelteCorrispondono } from './riconoscimento.ts'

// mescola è avvolta in un mock che di base si comporta come l'originale
// (importOriginal), così le domande sono normali ovunque tranne nel test
// che forza deliberatamente l'ordine delle carte per verificare la
// correzione anti-ripetizione (stesso pattern di produzione.test.ts).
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

describe('analisiValide', () => {
  it('una forma non ambigua restituisce una sola analisi', () => {
    const amo = verbo('amo')
    const forme = generaVerbo(amo)
    const presente3sg = trova(forme, 'indicativo', 'presente', 'attiva', '3', 'singolare') // amat
    const valide = analisiValide({ verbo: amo, forma: presente3sg })
    expect(valide).toHaveLength(1)
    expect(valide[0]).toMatchObject({ modo: 'indicativo', tempo: 'presente', diatesi: 'attiva' })
  })

  it('"regam" (rego) è ambigua: futuro indicativo o congiuntivo presente', () => {
    const rego = verbo('rego')
    const forme = generaVerbo(rego)
    const futuro1sg = trova(forme, 'indicativo', 'futuro', 'attiva', '1', 'singolare')
    expect(futuro1sg.standard).toBe('regam')

    const valide = analisiValide({ verbo: rego, forma: futuro1sg })
    expect(valide.some((a) => a.modo === 'indicativo' && a.tempo === 'futuro')).toBe(true)
    expect(valide.some((a) => a.modo === 'congiuntivo' && a.tempo === 'presente')).toBe(true)
  })

  it('"amaveris" (amo) è ambigua: futuro anteriore o congiuntivo perfetto', () => {
    const amo = verbo('amo')
    const forme = generaVerbo(amo)
    const futuroAnteriore2sg = trova(forme, 'indicativo', 'futuroAnteriore', 'attiva', '2', 'singolare')
    expect(futuroAnteriore2sg.standard).toBe('amaveris')

    const valide = analisiValide({ verbo: amo, forma: futuroAnteriore2sg })
    expect(valide.some((a) => a.modo === 'indicativo' && a.tempo === 'futuroAnteriore')).toBe(true)
    expect(valide.some((a) => a.modo === 'congiuntivo' && a.tempo === 'perfetto')).toBe(true)
  })
})

describe('scelteCorrispondono', () => {
  it('confronta i cinque campi dell\'analisi', () => {
    const analisi = { verbo: 'amo', persona: '3' as const, numero: 'singolare' as const, modo: 'indicativo' as const, tempo: 'presente' as const, diatesi: 'attiva' as const }
    expect(
      scelteCorrispondono(analisi, {
        persona: '3',
        numero: 'singolare',
        modo: 'indicativo',
        tempo: 'presente',
        diatesi: 'attiva',
      }),
    ).toBe(true)
    expect(
      scelteCorrispondono(analisi, {
        persona: '3',
        numero: 'singolare',
        modo: 'congiuntivo',
        tempo: 'presente',
        diatesi: 'attiva',
      }),
    ).toBe(false)
  })
})

describe('creaRisultato', () => {
  it('scelta corretta e non ambigua: un\'unica analisi valida', () => {
    const amo = verbo('amo')
    const forme = generaVerbo(amo)
    const presente3sg = trova(forme, 'indicativo', 'presente', 'attiva', '3', 'singolare')

    const risultato = creaRisultato(
      { verbo: amo, forma: presente3sg },
      { persona: '3', numero: 'singolare', modo: 'indicativo', tempo: 'presente', diatesi: 'attiva' },
    )
    expect(risultato.corretta).toBe(true)
    expect(risultato.analisiValide).toHaveLength(1)
    expect(risultato.formaTesto).toBe('amat')
    expect(risultato.domandaTesto).toContain('amo')
    expect(risultato.analisiDomanda).toEqual(presente3sg.analisi)
  })

  it('su una forma ambigua, una sola delle due analisi valide basta per essere corretta', () => {
    const rego = verbo('rego')
    const forme = generaVerbo(rego)
    const futuro1sg = trova(forme, 'indicativo', 'futuro', 'attiva', '1', 'singolare') // regam

    const sceltaCongiuntivo = creaRisultato(
      { verbo: rego, forma: futuro1sg },
      { persona: '1', numero: 'singolare', modo: 'congiuntivo', tempo: 'presente', diatesi: 'attiva' },
    )
    expect(sceltaCongiuntivo.corretta).toBe(true)
    expect(sceltaCongiuntivo.analisiValide.length).toBeGreaterThan(1)

    const sceltaIndicativo = creaRisultato(
      { verbo: rego, forma: futuro1sg },
      { persona: '1', numero: 'singolare', modo: 'indicativo', tempo: 'futuro', diatesi: 'attiva' },
    )
    expect(sceltaIndicativo.corretta).toBe(true)
  })

  it('una scelta che non corrisponde a nessuna analisi valida è un errore', () => {
    const amo = verbo('amo')
    const forme = generaVerbo(amo)
    const presente3sg = trova(forme, 'indicativo', 'presente', 'attiva', '3', 'singolare')

    const risultato = creaRisultato(
      { verbo: amo, forma: presente3sg },
      { persona: '1', numero: 'plurale', modo: 'congiuntivo', tempo: 'perfetto', diatesi: 'passiva' },
    )
    expect(risultato.corretta).toBe(false)
    expect(risultato.saltata).toBe(false)
  })

  it('con "Non lo so" (scelta null) il risultato è un errore senza scelta', () => {
    const amo = verbo('amo')
    const forme = generaVerbo(amo)
    const presente3sg = trova(forme, 'indicativo', 'presente', 'attiva', '3', 'singolare')

    const risultato = creaRisultato({ verbo: amo, forma: presente3sg }, null)
    expect(risultato.corretta).toBe(false)
    expect(risultato.saltata).toBe(true)
    expect(risultato.sceltaUtente).toBeNull()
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
    const [a, b, c, d, e, f] = formeCorrispondenti([amo], filtri)

    const mescolaMock = vi.mocked(mescola)
    mescolaMock.mockImplementationOnce(() => [a, b, c, d, e, f])
    mescolaMock.mockImplementationOnce(() => [f, e, d, c, b, a])

    const domande = creaDomande([amo], filtri, 7)

    expect(domande[5]).toBe(a)
    expect(domande[6]).not.toBe(a)
    expect(domande[6]).toBe(f)
  })
})

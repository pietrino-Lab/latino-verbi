import { describe, expect, it } from 'vitest'
import { wiktionary } from './__fixtures__/wiktionary.ts'
import { generaVerbo } from './generatore.ts'
import { verbi } from './datiVerbi.ts'
import type { Diatesi, Forma, Modo, Tempo } from './tipi.ts'

function ordinePersona(f: Forma): number {
  const base = f.analisi.numero === 'singolare' ? 0 : 3
  return base + (Number(f.analisi.persona) - 1)
}

function standardPerTempo(forme: Forma[], modo: Modo, tempo: Tempo, diatesi: Diatesi): string[] {
  return forme
    .filter((f) => f.analisi.modo === modo && f.analisi.tempo === tempo && f.analisi.diatesi === diatesi)
    .sort((a, b) => ordinePersona(a) - ordinePersona(b))
    .map((f) => f.standard)
}

function verbo(id: string) {
  const v = verbi.find((v) => v.id === id)
  if (!v) throw new Error(`Verbo "${id}" non trovato in data/verbi.json`)
  return v
}

const BLOCCHI: { chiave: keyof (typeof wiktionary)['amo']; modo: Modo; diatesi: Diatesi }[] = [
  { chiave: 'indicativoAttivo', modo: 'indicativo', diatesi: 'attiva' },
  { chiave: 'congiuntivoAttivo', modo: 'congiuntivo', diatesi: 'attiva' },
  { chiave: 'indicativoPassivo', modo: 'indicativo', diatesi: 'passiva' },
  { chiave: 'congiuntivoPassivo', modo: 'congiuntivo', diatesi: 'passiva' },
]

describe('generaVerbo confrontato con le tabelle di Wiktionary', () => {
  for (const [id, atteso] of Object.entries(wiktionary)) {
    describe(id, () => {
      const forme = generaVerbo(verbo(id))
      const attesoGenerico = atteso as Partial<Record<string, Record<string, string[]>>>
      for (const { chiave, modo, diatesi } of BLOCCHI) {
        const blocco = attesoGenerico[chiave]
        if (!blocco) continue
        for (const [tempo, formeAttese] of Object.entries(blocco)) {
          it(`${modo} ${diatesi} ${tempo}`, () => {
            expect(standardPerTempo(forme, modo, tempo as Tempo, diatesi)).toEqual(formeAttese)
          })
        }
      }
    })
  }
})

describe('varianti accettate previste da CLAUDE.md', () => {
  it('eo: il perfetto accetta anche il tema "ivi" (varianti di data/verbi.json)', () => {
    const forme = generaVerbo(verbo('eo'))
    const perfetto1sg = forme.find(
      (f) => f.analisi.modo === 'indicativo' && f.analisi.tempo === 'perfetto' && f.analisi.persona === '1' && f.analisi.numero === 'singolare',
    )!
    expect(perfetto1sg.standard).toBe('ii')
    expect(perfetto1sg.accettate).toContain('ivi')
  })

  it('peto: il perfetto accetta anche "petii" (varianti di data/verbi.json)', () => {
    const forme = generaVerbo(verbo('peto'))
    const perfetto1sg = forme.find(
      (f) => f.analisi.modo === 'indicativo' && f.analisi.tempo === 'perfetto' && f.analisi.persona === '1' && f.analisi.numero === 'singolare',
    )!
    expect(perfetto1sg.standard).toBe('petivi')
    expect(perfetto1sg.accettate).toContain('petii')
  })

  it('perfetto attivo, 3a plurale: "-erunt" accetta anche "-ere"', () => {
    const forme = generaVerbo(verbo('amo'))
    const perfetto3pl = forme.find(
      (f) => f.analisi.modo === 'indicativo' && f.analisi.tempo === 'perfetto' && f.analisi.persona === '3' && f.analisi.numero === 'plurale',
    )!
    expect(perfetto3pl.standard).toBe('amaverunt')
    expect(perfetto3pl.accettate).toEqual(['amaverunt', 'amavere'])
  })

  it('la variante "-ere" NON si applica a forme che finiscono per coincidenza in "-erunt" ma non sono il perfetto indicativo attivo', () => {
    const casi: [string, string, string][] = [
      ['sum', 'erunt', 'futuro, non perfetto'],
      ['fero', 'ferunt', 'presente, non perfetto'],
      ['quaero', 'quaerunt', 'presente, non perfetto'],
      ['possum', 'poterunt', 'futuro, non perfetto'],
      ['absum', 'aberunt', 'futuro, non perfetto'],
      ['prosum', 'proderunt', 'futuro, non perfetto'],
    ]
    for (const [id, formaStandard, motivo] of casi) {
      const forme = generaVerbo(verbo(id))
      const trovata = forme.find((f) => f.standard === formaStandard)!
      expect(trovata, `${id}: "${formaStandard}" non trovata`).toBeDefined()
      expect(trovata.accettate, `${id}: "${formaStandard}" (${motivo}) non deve avere varianti`).toEqual([formaStandard])
    }
  })

  it('la variante "-re" NON si applica alla 2a singolare attiva (es. "amaveris")', () => {
    const forme = generaVerbo(verbo('amo'))
    const futuroAnteriore2sg = forme.find(
      (f) => f.analisi.modo === 'indicativo' && f.analisi.tempo === 'futuroAnteriore' && f.analisi.diatesi === 'attiva' && f.analisi.persona === '2' && f.analisi.numero === 'singolare',
    )!
    expect(futuroAnteriore2sg.standard).toBe('amaveris')
    expect(futuroAnteriore2sg.accettate).toEqual(['amaveris'])
  })

  it('2a singolare passiva in "-ris": accetta anche "-re"', () => {
    const forme = generaVerbo(verbo('amo'))
    const presente2sgPassivo = forme.find(
      (f) => f.analisi.modo === 'indicativo' && f.analisi.tempo === 'presente' && f.analisi.diatesi === 'passiva' && f.analisi.persona === '2' && f.analisi.numero === 'singolare',
    )!
    expect(presente2sgPassivo.standard).toBe('amaris')
    expect(presente2sgPassivo.accettate).toEqual(['amaris', 'amare'])
  })

  it('perifrastiche: si accettano tutti i generi, lo standard è il maschile', () => {
    const forme = generaVerbo(verbo('amo'))
    const perfetto1pl = forme.find(
      (f) => f.analisi.modo === 'indicativo' && f.analisi.tempo === 'perfetto' && f.analisi.diatesi === 'passiva' && f.analisi.persona === '1' && f.analisi.numero === 'plurale',
    )!
    expect(perfetto1pl.standard).toBe('amati sumus')
    expect(perfetto1pl.accettate).toEqual(['amati sumus', 'amatae sumus', 'amata sumus'])
  })
})

describe('rispetto di passivo:false e supino null', () => {
  it('sto (passivo:false) non genera nessuna forma passiva', () => {
    const forme = generaVerbo(verbo('sto'))
    expect(forme.some((f) => f.analisi.diatesi === 'passiva')).toBe(false)
  })

  it('timeo (passivo:true, supino null) genera il presente passivo ma non il perfetto passivo', () => {
    const forme = generaVerbo(verbo('timeo'))
    expect(forme.some((f) => f.analisi.diatesi === 'passiva' && f.analisi.tempo === 'presente')).toBe(true)
    expect(forme.some((f) => f.analisi.diatesi === 'passiva' && f.analisi.tempo === 'perfetto')).toBe(false)
  })
})

describe('tutti i verbi di data/verbi.json si generano senza errori', () => {
  for (const v of verbi) {
    it(`${v.id} genera il numero di forme atteso`, () => {
      const forme = generaVerbo(v)
      expect(forme.length).toBeGreaterThan(0)

      const combinazioniAttive = 10 // 6 indicativo + 4 congiuntivo
      const combinazioniPassivePresente = v.passivo ? 5 : 0
      const combinazioniPassivePerfetto = v.passivo && v.paradigma[3] !== null ? 5 : 0
      const combinazioniAttese = combinazioniAttive + combinazioniPassivePresente + combinazioniPassivePerfetto

      expect(forme.length).toBe(combinazioniAttese * 6)
      for (const forma of forme) {
        expect(forma.standard.length).toBeGreaterThan(0)
        expect(forma.accettate).toContain(forma.standard)
      }
    })
  }
})

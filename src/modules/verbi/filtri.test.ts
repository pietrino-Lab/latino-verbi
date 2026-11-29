import { describe, expect, it } from 'vitest'
import { verbi } from './engine/index.ts'
import {
  contaFormeCorrispondenti,
  selezioneDopoCambioConiugazioni,
  verbiPerConiugazioni,
} from './filtri.ts'

const amo = verbi.find((v) => v.id === 'amo')!
const sum = verbi.find((v) => v.id === 'sum')! // irregolare, senza passivo

describe('contaFormeCorrispondenti', () => {
  it('conta le 6 persone di un tempo attivo di un solo verbo', () => {
    const totale = contaFormeCorrispondenti([amo], {
      modi: ['indicativo'],
      tempi: ['presente'],
      diatesi: ['attiva'],
    })
    expect(totale).toBe(6)
  })

  it('restituisce 0 se nessun modo è selezionato', () => {
    const totale = contaFormeCorrispondenti([amo], {
      modi: [],
      tempi: ['presente'],
      diatesi: ['attiva'],
    })
    expect(totale).toBe(0)
  })

  it('restituisce 0 per un verbo senza passivo se si chiede solo il passivo', () => {
    const totale = contaFormeCorrispondenti([sum], {
      modi: ['indicativo', 'congiuntivo'],
      tempi: ['presente', 'imperfetto', 'futuro', 'perfetto', 'piuccheperfetto', 'futuroAnteriore'],
      diatesi: ['passiva'],
    })
    expect(totale).toBe(0)
  })

  it('somma le forme di più verbi', () => {
    const rego = verbi.find((v) => v.id === 'rego')!
    const filtri = {
      modi: ['indicativo'] as const,
      tempi: ['presente'] as const,
      diatesi: ['attiva'] as const,
    }
    const singolo = contaFormeCorrispondenti([amo], filtri)
    const doppio = contaFormeCorrispondenti([amo, rego], filtri)
    expect(doppio).toBe(singolo * 2)
  })
})

describe('verbiPerConiugazioni', () => {
  it('include solo i verbi delle coniugazioni scelte', () => {
    const risultato = verbiPerConiugazioni(verbi, ['irregolare'])
    expect(risultato.every((v) => v.coniugazione === 'irregolare')).toBe(true)
    expect(risultato.some((v) => v.id === 'sum')).toBe(true)
    expect(risultato.some((v) => v.id === 'amo')).toBe(false)
  })
})

describe('selezioneDopoCambioConiugazioni', () => {
  it('toglie dalla selezione i verbi la cui coniugazione viene despuntata', () => {
    // amo è di 1a coniugazione, sum è irregolare.
    const selezionati = ['amo', 'sum']
    const risultato = selezioneDopoCambioConiugazioni(selezionati, verbi, ['irregolare'])
    expect(risultato).toEqual(['sum'])
  })

  it('non cambia nulla se la coniugazione resta spuntata', () => {
    const selezionati = ['amo']
    const risultato = selezioneDopoCambioConiugazioni(selezionati, verbi, ['1', 'irregolare'])
    expect(risultato).toEqual(['amo'])
  })
})

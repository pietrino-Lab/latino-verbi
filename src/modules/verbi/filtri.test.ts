import { describe, expect, it } from 'vitest'
import { verbi } from './engine/index.ts'
import {
  contaFormeCorrispondenti,
  formeCorrispondenti,
  ORDINE_CONIUGAZIONI,
  raggruppaPerConiugazione,
  selezioneDopoCambioConiugazioni,
  verbiEffettivi,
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

describe('formeCorrispondenti', () => {
  it('ha tanti elementi quanti ne conta contaFormeCorrispondenti, con il verbo giusto', () => {
    const filtri = { modi: ['indicativo'] as const, tempi: ['presente'] as const, diatesi: ['attiva'] as const }
    const risultato = formeCorrispondenti([amo], filtri)
    expect(risultato).toHaveLength(contaFormeCorrispondenti([amo], filtri))
    expect(risultato.every((r) => r.verbo === amo)).toBe(true)
    expect(risultato.every((r) => r.forma.analisi.modo === 'indicativo')).toBe(true)
  })
})

describe('verbiEffettivi', () => {
  it('con modalitaVerbi "tutti" restituisce tutti i verbi delle coniugazioni scelte', () => {
    const risultato = verbiEffettivi(verbi, {
      coniugazioni: ['irregolare'],
      modalitaVerbi: 'tutti',
      verbiSelezionati: [],
    })
    expect(risultato).toEqual(verbiPerConiugazioni(verbi, ['irregolare']))
  })

  it('con modalitaVerbi "scegli" restituisce solo i verbi selezionati (tra quelli ammessi)', () => {
    const risultato = verbiEffettivi(verbi, {
      coniugazioni: ['1', 'irregolare'],
      modalitaVerbi: 'scegli',
      verbiSelezionati: ['amo', 'sum'],
    })
    expect(risultato.map((v) => v.id).sort()).toEqual(['amo', 'sum'])
  })

  it('ignora una selezione che non appartiene alle coniugazioni scelte', () => {
    const risultato = verbiEffettivi(verbi, {
      coniugazioni: ['1'],
      modalitaVerbi: 'scegli',
      verbiSelezionati: ['sum'],
    })
    expect(risultato).toEqual([])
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

describe('raggruppaPerConiugazione', () => {
  it('raggruppa i verbi nell\'ordine delle coniugazioni, omettendo i gruppi vuoti', () => {
    const gruppi = raggruppaPerConiugazione(verbi)
    const coniugazioniPresenti = gruppi.map((g) => g.coniugazione)

    // L'ordine dei gruppi segue ORDINE_CONIUGAZIONI, senza buchi.
    const indici = coniugazioniPresenti.map((c) => ORDINE_CONIUGAZIONI.indexOf(c))
    expect(indici).toEqual([...indici].sort((a, b) => a - b))

    for (const gruppo of gruppi) {
      expect(gruppo.verbi.every((v) => v.coniugazione === gruppo.coniugazione)).toBe(true)
      expect(gruppo.verbi.length).toBeGreaterThan(0)
    }
  })

  it('omette una coniugazione se non ha verbi nell\'elenco passato', () => {
    const soloAmo = [amo]
    const gruppi = raggruppaPerConiugazione(soloAmo)
    expect(gruppi).toEqual([{ coniugazione: '1', verbi: [amo] }])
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

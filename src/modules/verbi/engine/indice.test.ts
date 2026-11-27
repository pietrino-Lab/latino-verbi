import { describe, expect, it } from 'vitest'
import { verbi } from './datiVerbi.ts'
import { costruisciIndice } from './indice.ts'

describe('costruisciIndice', () => {
  const indice = costruisciIndice(verbi)

  it('"regam" è ambigua: futuro indicativo o congiuntivo presente (3a coniugazione)', () => {
    const analisi = indice.get('regam')!
    expect(analisi.some((a) => a.verbo === 'rego' && a.modo === 'indicativo' && a.tempo === 'futuro')).toBe(true)
    expect(analisi.some((a) => a.verbo === 'rego' && a.modo === 'congiuntivo' && a.tempo === 'presente')).toBe(true)
  })

  it('"audiam" è ambigua: futuro indicativo o congiuntivo presente (4a coniugazione)', () => {
    const analisi = indice.get('audiam')!
    expect(analisi.some((a) => a.verbo === 'audio' && a.modo === 'indicativo' && a.tempo === 'futuro')).toBe(true)
    expect(analisi.some((a) => a.verbo === 'audio' && a.modo === 'congiuntivo' && a.tempo === 'presente')).toBe(true)
  })

  it('"amaveris" è ambigua: futuro anteriore o congiuntivo perfetto', () => {
    const analisi = indice.get('amaveris')!
    expect(analisi.some((a) => a.verbo === 'amo' && a.modo === 'indicativo' && a.tempo === 'futuroAnteriore')).toBe(true)
    expect(analisi.some((a) => a.verbo === 'amo' && a.modo === 'congiuntivo' && a.tempo === 'perfetto')).toBe(true)
  })

  it('una forma non ambigua restituisce una sola analisi', () => {
    const analisi = indice.get('amamus')!
    expect(analisi).toHaveLength(1)
    expect(analisi[0]).toMatchObject({ verbo: 'amo', modo: 'indicativo', tempo: 'presente', diatesi: 'attiva' })
  })

  it('le varianti (es. "amavere") sono indicizzate sulla stessa analisi dello standard', () => {
    const analisi = indice.get('amavere')!
    expect(analisi.some((a) => a.verbo === 'amo' && a.tempo === 'perfetto')).toBe(true)
  })

  it('una forma inesistente non è nell\'indice', () => {
    expect(indice.has('xyzxyz')).toBe(false)
  })
})

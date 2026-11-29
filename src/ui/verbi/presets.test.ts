import { describe, expect, it } from 'vitest'
import { PRESET, presetCorrisponde } from './presets.ts'

const presentImperfetto = PRESET.find((p) => p.id === 'presente-imperfetto')!
const tutto = PRESET.find((p) => p.id === 'tutto')!

describe('presetCorrisponde', () => {
  it('riconosce un preset parziale guardando solo modi e tempi', () => {
    const corrisponde = presetCorrisponde(presentImperfetto, {
      modi: presentImperfetto.modi,
      tempi: presentImperfetto.tempi,
      // Diatesi e coniugazioni diverse dal default: il preset non le imposta,
      // quindi non devono impedire il match.
      diatesi: ['passiva'],
      coniugazioni: ['1'],
      modalitaVerbi: 'tutti',
    })
    expect(corrisponde).toBe(true)
  })

  it('non corrisponde se modi o tempi differiscono', () => {
    const corrisponde = presetCorrisponde(presentImperfetto, {
      modi: presentImperfetto.modi,
      tempi: ['presente'],
      diatesi: ['attiva', 'passiva'],
      coniugazioni: ['1', '2', '3', '3-io', '4', 'irregolare'],
      modalitaVerbi: 'tutti',
    })
    expect(corrisponde).toBe(false)
  })

  it('per il preset "Tutto" controlla anche diatesi, coniugazioni e modalità verbi', () => {
    const base = {
      modi: tutto.modi,
      tempi: tutto.tempi,
      diatesi: tutto.diatesi!,
      coniugazioni: tutto.coniugazioni!,
      modalitaVerbi: 'tutti' as const,
    }
    expect(presetCorrisponde(tutto, base)).toBe(true)
    expect(presetCorrisponde(tutto, { ...base, modalitaVerbi: 'scegli' })).toBe(false)
    expect(presetCorrisponde(tutto, { ...base, diatesi: ['attiva'] })).toBe(false)
    expect(presetCorrisponde(tutto, { ...base, coniugazioni: ['1'] })).toBe(false)
  })
})

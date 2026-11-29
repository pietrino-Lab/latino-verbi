import type { Coniugazione, Diatesi, Modo, Tempo } from '../../modules/verbi/engine/index.ts'

export interface Preset {
  id: string
  nome: string
  modi: Modo[]
  tempi: Tempo[]
  // Impostati solo dal preset "Tutto": azzerano anche gli altri filtri.
  diatesi?: Diatesi[]
  coniugazioni?: Coniugazione[]
  tuttiIVerbi?: boolean
}

const TUTTI_I_TEMPI: Tempo[] = [
  'presente',
  'imperfetto',
  'futuro',
  'perfetto',
  'piuccheperfetto',
  'futuroAnteriore',
]

export interface StatoFiltri {
  modi: readonly Modo[]
  tempi: readonly Tempo[]
  diatesi: readonly Diatesi[]
  coniugazioni: readonly Coniugazione[]
  modalitaVerbi: 'tutti' | 'scegli'
}

function stessoInsieme<T>(a: readonly T[], b: readonly T[]): boolean {
  if (a.length !== b.length) return false
  const insiemeB = new Set(b)
  return a.every((v) => insiemeB.has(v))
}

// Un preset è "attivo" se i filtri che imposta corrispondono esattamente a
// quelli correnti. I campi che il preset non imposta (es. diatesi nei preset
// parziali) non vengono confrontati: applicare quel preset non li cambia.
export function presetCorrisponde(preset: Preset, stato: StatoFiltri): boolean {
  if (!stessoInsieme(stato.modi, preset.modi)) return false
  if (!stessoInsieme(stato.tempi, preset.tempi)) return false
  if (preset.diatesi && !stessoInsieme(stato.diatesi, preset.diatesi)) return false
  if (preset.coniugazioni && !stessoInsieme(stato.coniugazioni, preset.coniugazioni)) return false
  if (preset.tuttiIVerbi && stato.modalitaVerbi !== 'tutti') return false
  return true
}

export const PRESET: Preset[] = [
  {
    id: 'presente-imperfetto',
    nome: 'Presente e imperfetto',
    modi: ['indicativo', 'congiuntivo'],
    tempi: ['presente', 'imperfetto'],
  },
  {
    id: 'sistema-presente',
    nome: 'Sistema del presente',
    modi: ['indicativo', 'congiuntivo'],
    tempi: ['presente', 'imperfetto', 'futuro'],
  },
  {
    id: 'sistema-perfetto',
    nome: 'Sistema del perfetto',
    modi: ['indicativo', 'congiuntivo'],
    tempi: ['perfetto', 'piuccheperfetto', 'futuroAnteriore'],
  },
  {
    id: 'congiuntivo',
    nome: 'Congiuntivo',
    modi: ['congiuntivo'],
    tempi: ['presente', 'imperfetto', 'perfetto', 'piuccheperfetto'],
  },
  {
    id: 'tutto',
    nome: 'Tutto',
    modi: ['indicativo', 'congiuntivo'],
    tempi: TUTTI_I_TEMPI,
    diatesi: ['attiva', 'passiva'],
    coniugazioni: ['1', '2', '3', '3-io', '4', 'irregolare'],
    tuttiIVerbi: true,
  },
]

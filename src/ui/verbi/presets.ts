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

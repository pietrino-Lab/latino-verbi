// Esercizi del modulo Verbi: produzione, riconoscimento (e in futuro
// traduzione).
export {
  creaDomande as creaDomandeProduzione,
  creaRisultato as creaRisultatoProduzione,
  formeStessoTempo,
  valutaRisposta,
} from './produzione.ts'
export type { EsitoRisposta, RisultatoProduzione } from './produzione.ts'

export {
  analisiValide,
  creaDomande as creaDomandeRiconoscimento,
  creaRisultato as creaRisultatoRiconoscimento,
  scelteCorrispondono,
} from './riconoscimento.ts'
export type { AnalisiScelta, RisultatoRiconoscimento } from './riconoscimento.ts'

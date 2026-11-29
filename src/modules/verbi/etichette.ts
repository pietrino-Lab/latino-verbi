// Etichette in italiano per i valori del motore, condivise da Impostazioni
// e dagli esercizi (produzione, e in futuro riconoscimento) così la stessa
// terminologia resta identica in tutta l'interfaccia.
import type { Analisi, Coniugazione, Diatesi, Modo, Persona, Tempo, VerboDati } from './engine/index.ts'

export const ETICHETTE_MODO: Record<Modo, string> = { indicativo: 'Indicativo', congiuntivo: 'Congiuntivo' }
export const ETICHETTE_TEMPO: Record<Tempo, string> = {
  presente: 'Presente',
  imperfetto: 'Imperfetto',
  futuro: 'Futuro',
  perfetto: 'Perfetto',
  piuccheperfetto: 'Piuccheperfetto',
  futuroAnteriore: 'Futuro anteriore',
}
export const ETICHETTE_DIATESI: Record<Diatesi, string> = { attiva: 'Attivo', passiva: 'Passivo' }
export const ETICHETTE_CONIUGAZIONE: Record<Coniugazione, string> = {
  '1': '1ª',
  '2': '2ª',
  '3': '3ª',
  '3-io': '3ª -io',
  '4': '4ª',
  irregolare: 'Irregolari',
}
export const ETICHETTE_PERSONA: Record<Persona, string> = { '1': '1ª', '2': '2ª', '3': '3ª' }

// I cinque campi usati per descrivere un'analisi in italiano: Analisi (ha
// anche il verbo) e la scelta dell'utente nel riconoscimento (AnalisiScelta,
// senza verbo) vanno entrambi bene.
type AnalisiDescrivibile = Pick<Analisi, 'persona' | 'numero' | 'modo' | 'tempo' | 'diatesi'>

// Descrizione in italiano di un'analisi, es.:
// "3ª persona plurale, congiuntivo imperfetto, passivo".
export function formattaAnalisi(analisi: AnalisiDescrivibile): string {
  const persona = `${ETICHETTE_PERSONA[analisi.persona]} persona ${analisi.numero}`
  const modoTempo = `${ETICHETTE_MODO[analisi.modo].toLowerCase()} ${ETICHETTE_TEMPO[analisi.tempo].toLowerCase()}`
  const diatesi = ETICHETTE_DIATESI[analisi.diatesi].toLowerCase()
  return `${persona}, ${modoTempo}, ${diatesi}`
}

// Frase della domanda nell'esercizio di produzione, es.:
// "rego (reggere, governare): 3ª persona plurale, congiuntivo imperfetto, passivo".
export function formattaDomanda(verbo: VerboDati, analisi: Analisi): string {
  return `${verbo.id} (${verbo.significato}): ${formattaAnalisi(analisi)}`
}

// Frase della domanda nell'esercizio di riconoscimento, es.:
// "rego (reggere, governare): che forma è «regam»?".
export function formattaDomandaRiconoscimento(verbo: VerboDati, formaTesto: string): string {
  return `${verbo.id} (${verbo.significato}): che forma è «${formaTesto}»?`
}

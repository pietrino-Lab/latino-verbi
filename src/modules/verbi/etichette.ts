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

// Frase della domanda nell'esercizio di produzione, es.:
// "rego (reggere, governare): 3ª persona plurale, congiuntivo imperfetto, passivo".
export function formattaDomanda(verbo: VerboDati, analisi: Analisi): string {
  const persona = `${ETICHETTE_PERSONA[analisi.persona]} persona ${analisi.numero}`
  const modoTempo = `${ETICHETTE_MODO[analisi.modo].toLowerCase()} ${ETICHETTE_TEMPO[analisi.tempo].toLowerCase()}`
  const diatesi = ETICHETTE_DIATESI[analisi.diatesi].toLowerCase()
  return `${verbo.id} (${verbo.significato}): ${persona}, ${modoTempo}, ${diatesi}`
}

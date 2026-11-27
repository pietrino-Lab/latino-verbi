// API pubblica del motore di generazione dei verbi.
export { verbi } from './datiVerbi.ts'
export { generaVerbo } from './generatore.ts'
export { costruisciIndice } from './indice.ts'
export type { Analisi, Coniugazione, Diatesi, Forma, Modo, Numero, Persona, Tempo, VerboDati } from './tipi.ts'
export { validaTuttiIVerbi, validaVerbo } from './validazione.ts'

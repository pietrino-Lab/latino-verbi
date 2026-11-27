// Carica l'unica fonte dei verbi (data/verbi.json) e la tipizza.
// L'attributo "with { type: 'json' }" serve perché questo file viene eseguito
// sia da Vite/Vitest sia direttamente da Node (per lo script "tabella"),
// e Node richiede questa sintassi per importare JSON da un modulo ESM.
import dati from '../../../../data/verbi.json' with { type: 'json' }
import type { VerboDati } from './tipi.ts'

export const verbi = dati.verbi as unknown as VerboDati[]

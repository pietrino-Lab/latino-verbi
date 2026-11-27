// Indice inverso: forma normalizzata -> tutte le analisi possibili.
// Serve per il riconoscimento (Fase 4): se una forma è ambigua (es. "regam"),
// restituisce tutte le analisi valide.
import { normalizza } from '../../../core/normalizzazione.ts'
import { generaVerbo } from './generatore.ts'
import type { Analisi, VerboDati } from './tipi.ts'

export function costruisciIndice(verbi: readonly VerboDati[]): Map<string, Analisi[]> {
  const indice = new Map<string, Analisi[]>()
  for (const verbo of verbi) {
    for (const forma of generaVerbo(verbo)) {
      for (const variante of forma.accettate) {
        const chiave = normalizza(variante)
        const analisi = indice.get(chiave)
        if (analisi) {
          analisi.push(forma.analisi)
        } else {
          indice.set(chiave, [forma.analisi])
        }
      }
    }
  }
  return indice
}

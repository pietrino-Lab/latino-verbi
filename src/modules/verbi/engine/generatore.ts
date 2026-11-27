// Punto d'ingresso del motore: a partire dai dati di un verbo, genera tutte
// le Forma richieste, scegliendo tra la generazione regolare e le tabelle
// irregolari, e gestendo il caso speciale di facio/fio.
import { formeFioPassivo, generaFormeIrregolari } from './irregolari.ts'
import { generaFormeRegolari } from './regolari.ts'
import type { Forma, VerboDati } from './tipi.ts'

export function generaVerbo(verbo: VerboDati): Forma[] {
  if (verbo.coniugazione === 'irregolare') {
    return generaFormeIrregolari(verbo.id)
  }

  const forme = generaFormeRegolari(verbo)

  if (verbo.id === 'facio') {
    // Il sistema del presente passivo di facio è il verbo suppletivo fio;
    // il perfetto passivo ("factus sum") resta quello regolare generato
    // sopra e non va toccato.
    const sistemaPresentePassivo = new Set([
      'indicativo:presente',
      'indicativo:imperfetto',
      'indicativo:futuro',
      'congiuntivo:presente',
      'congiuntivo:imperfetto',
    ])
    const senzaPresentePassivoRegolare = forme.filter(
      (f) => !(f.analisi.diatesi === 'passiva' && sistemaPresentePassivo.has(`${f.analisi.modo}:${f.analisi.tempo}`)),
    )
    return [...senzaPresentePassivoRegolare, ...formeFioPassivo(verbo.id)]
  }

  return forme
}

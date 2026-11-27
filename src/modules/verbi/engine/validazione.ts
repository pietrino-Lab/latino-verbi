// Validazione di data/verbi.json: segnala paradigmi incompleti o incoerenti
// con la coniugazione indicata. Non blocca l'app: serve a Pietro per
// scoprire un errore di trascrizione quando aggiunge un verbo.
import type { VerboDati } from './tipi.ts'

export function validaVerbo(verbo: VerboDati): string[] {
  const problemi: string[] = []
  const [presSg1, presSg2, perfetto, supino, infinito] = verbo.paradigma

  if (!presSg1 || !presSg2 || !perfetto || !infinito) {
    problemi.push('manca una forma obbligatoria del paradigma (1a/2a sing. presente, perfetto o infinito)')
  }
  if (supino !== null && !supino.endsWith('um')) {
    problemi.push(`il supino "${supino}" non finisce in "-um"`)
  }

  switch (verbo.coniugazione) {
    case '1':
      if (!infinito.endsWith('are')) problemi.push(`coniugazione "1" ma infinito "${infinito}" non finisce in "-are"`)
      if (!presSg2.endsWith('as')) problemi.push(`coniugazione "1" ma 2a sing. presente "${presSg2}" non finisce in "-as"`)
      break
    case '2':
      if (!infinito.endsWith('ere')) problemi.push(`coniugazione "2" ma infinito "${infinito}" non finisce in "-ere"`)
      if (!presSg2.endsWith('es')) problemi.push(`coniugazione "2" ma 2a sing. presente "${presSg2}" non finisce in "-es"`)
      break
    case '3':
      if (!infinito.endsWith('ere')) problemi.push(`coniugazione "3" ma infinito "${infinito}" non finisce in "-ere"`)
      if (!presSg2.endsWith('is')) problemi.push(`coniugazione "3" ma 2a sing. presente "${presSg2}" non finisce in "-is"`)
      if (presSg1.endsWith('io')) problemi.push(`coniugazione "3" ma 1a sing. presente "${presSg1}" finisce in "-io" (sarebbe "3-io")`)
      break
    case '3-io':
      if (!infinito.endsWith('ere')) problemi.push(`coniugazione "3-io" ma infinito "${infinito}" non finisce in "-ere"`)
      if (!presSg2.endsWith('is')) problemi.push(`coniugazione "3-io" ma 2a sing. presente "${presSg2}" non finisce in "-is"`)
      if (!presSg1.endsWith('io')) problemi.push(`coniugazione "3-io" ma 1a sing. presente "${presSg1}" non finisce in "-io"`)
      break
    case '4':
      if (!infinito.endsWith('ire')) problemi.push(`coniugazione "4" ma infinito "${infinito}" non finisce in "-ire"`)
      if (!presSg2.endsWith('is')) problemi.push(`coniugazione "4" ma 2a sing. presente "${presSg2}" non finisce in "-is"`)
      break
    case 'irregolare':
      break
  }

  return problemi
}

export function validaTuttiIVerbi(verbi: readonly VerboDati[]): Record<string, string[]> {
  const problemi: Record<string, string[]> = {}
  for (const verbo of verbi) {
    const problemiVerbo = validaVerbo(verbo)
    if (problemiVerbo.length > 0) problemi[verbo.id] = problemiVerbo
  }
  return problemi
}

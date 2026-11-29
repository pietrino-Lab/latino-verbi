// Funzioni pure per filtrare verbi e forme in base alle impostazioni di
// sessione. Separate dai componenti UI così sono testabili da sole, e
// riusabili dalle Fasi 3-4 per generare le domande vere.
import { generaVerbo } from './engine/index.ts'
import type { Coniugazione, Diatesi, Modo, Tempo, VerboDati } from './engine/index.ts'

export interface FiltriForme {
  modi: readonly Modo[]
  tempi: readonly Tempo[]
  diatesi: readonly Diatesi[]
}

// I verbi che appartengono a una delle coniugazioni scelte.
export function verbiPerConiugazioni(
  tutti: readonly VerboDati[],
  coniugazioni: readonly Coniugazione[],
): VerboDati[] {
  return tutti.filter((verbo) => coniugazioni.includes(verbo.coniugazione))
}

// Quante forme generate dal motore corrispondono ai filtri di modo/tempo/
// diatesi, per i verbi indicati. Ogni forma contata è una possibile domanda
// (una combinazione verbo+analisi), non le singole grafie accettate.
export function contaFormeCorrispondenti(
  verbi: readonly VerboDati[],
  filtri: FiltriForme,
): number {
  let totale = 0
  for (const verbo of verbi) {
    for (const forma of generaVerbo(verbo)) {
      const { modo, tempo, diatesi } = forma.analisi
      if (
        filtri.modi.includes(modo) &&
        filtri.tempi.includes(tempo) &&
        filtri.diatesi.includes(diatesi)
      ) {
        totale++
      }
    }
  }
  return totale
}

// Quando l'utente despunta una coniugazione, i verbi scelti a mano che
// appartengono a quella coniugazione vanno tolti dalla selezione.
export function selezioneDopoCambioConiugazioni(
  selezionati: readonly string[],
  tutti: readonly VerboDati[],
  coniugazioniAttive: readonly Coniugazione[],
): string[] {
  const coniugazionePerId = new Map(tutti.map((verbo) => [verbo.id, verbo.coniugazione]))
  return selezionati.filter((id) => {
    const coniugazione = coniugazionePerId.get(id)
    return coniugazione !== undefined && coniugazioniAttive.includes(coniugazione)
  })
}

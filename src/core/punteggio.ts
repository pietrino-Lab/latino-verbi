// Riepilogo di fine sessione, condiviso dagli esercizi (produzione,
// riconoscimento): ogni esercizio definisce il proprio tipo di risultato,
// che deve solo dire se la domanda è stata risposta correttamente.
export interface EsitoDomanda {
  corretta: boolean
}

export interface Riepilogo<T extends EsitoDomanda> {
  totale: number
  corrette: number
  errori: T[]
}

export function creaRiepilogo<T extends EsitoDomanda>(risultati: readonly T[]): Riepilogo<T> {
  return {
    totale: risultati.length,
    corrette: risultati.filter((r) => r.corretta).length,
    errori: risultati.filter((r) => !r.corretta),
  }
}

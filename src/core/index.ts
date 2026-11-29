// Tipi condivisi tra i moduli (Verbi, e in futuro Sostantivi...): ogni modulo
// esporta un Modulo con il proprio elenco di Esercizio, e la home costruisce
// il menu leggendo questi dati senza conoscere i dettagli di ogni modulo.

export interface Esercizio {
  id: string
  nome: string
  descrizione: string
  // false = mostrato come "in arrivo", non cliccabile.
  disponibile: boolean
}

export interface Modulo {
  id: string
  nome: string
  descrizione: string
  esercizi: Esercizio[]
}

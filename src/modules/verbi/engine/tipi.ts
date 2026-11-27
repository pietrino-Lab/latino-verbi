// Tipi condivisi dal motore dei verbi. Tipi stringa letterale e non "enum":
// il tsconfig del progetto ha "erasableSyntaxOnly", che vieta gli enum.

export type Persona = '1' | '2' | '3'
export type Numero = 'singolare' | 'plurale'
export type Modo = 'indicativo' | 'congiuntivo'
export type Tempo =
  | 'presente'
  | 'imperfetto'
  | 'futuro'
  | 'perfetto'
  | 'piuccheperfetto'
  | 'futuroAnteriore'
export type Diatesi = 'attiva' | 'passiva'
export type Coniugazione = '1' | '2' | '3' | '3-io' | '4' | 'irregolare'

// Analisi grammaticale completa di una forma verbale.
export interface Analisi {
  verbo: string
  modo: Modo
  tempo: Tempo
  diatesi: Diatesi
  persona: Persona
  numero: Numero
}

// Una forma generata: "standard" è quella mostrata nella correzione,
// "accettate" sono tutte le grafie considerate corrette (standard compresa).
export interface Forma {
  analisi: Analisi
  standard: string
  accettate: string[]
}

// Rispecchia la forma di un verbo in data/verbi.json.
export interface VerboDati {
  id: string
  paradigma: [string, string, string, string | null, string]
  coniugazione: Coniugazione
  significato: string
  passivo: boolean
  varianti?: { perfetto?: string[] }
  participioFuturo?: string
  note?: string
}

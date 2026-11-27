// Funzioni di basso livello condivise da regolari.ts e irregolari.ts per
// costruire le Forma a partire da liste di 6 forme (una per persona) e per
// applicare le varianti "automatiche" previste da CLAUDE.md:
// - perfetto attivo, 3a plurale: "-erunt" accetta anche "-ere" (amavere)
// - qualsiasi 2a singolare passiva in "-ris" accetta anche "-re" (amabare)
import type { Analisi, Diatesi, Forma, Modo, Numero, Persona, Tempo } from './tipi.ts'

export const PERSONE: ReadonlyArray<{ persona: Persona; numero: Numero }> = [
  { persona: '1', numero: 'singolare' },
  { persona: '2', numero: 'singolare' },
  { persona: '3', numero: 'singolare' },
  { persona: '1', numero: 'plurale' },
  { persona: '2', numero: 'plurale' },
  { persona: '3', numero: 'plurale' },
]

export function variantiRis(standard: string): string[] {
  return standard.endsWith('ris') ? [standard, standard.slice(0, -3) + 're'] : [standard]
}

export function variantiErunt(standard: string): string[] {
  return standard.endsWith('erunt') ? [standard, standard.slice(0, -5) + 'ere'] : [standard]
}

function espandiVariante(diatesi: Diatesi, forma: string): string[] {
  return diatesi === 'passiva' ? variantiRis(forma) : variantiErunt(forma)
}

// Costruisce le 6 Forma di una combinazione modo/tempo/diatesi a partire da
// una sola serie di forme standard (il caso comune).
export function costruisciTempo(
  verbo: string,
  modo: Modo,
  tempo: Tempo,
  diatesi: Diatesi,
  forme: readonly string[],
): Forma[] {
  return costruisciTempoMultiStem(verbo, modo, tempo, diatesi, [forme])
}

// Come costruisciTempo, ma con più varianti di tema (es. "eo": perfetto
// "ii" e variante "ivi"). La prima variante è quella "standard" mostrata
// nella correzione; tutte vengono incluse tra le forme accettate.
export function costruisciTempoMultiStem(
  verbo: string,
  modo: Modo,
  tempo: Tempo,
  diatesi: Diatesi,
  varianti: readonly (readonly string[])[],
): Forma[] {
  return PERSONE.map(({ persona, numero }, i) => {
    const standard = varianti[0][i]
    const accettate = [...new Set(varianti.flatMap((forme) => espandiVariante(diatesi, forme[i])))]
    const analisi: Analisi = { verbo, modo, tempo, diatesi, persona, numero }
    return { analisi, standard, accettate }
  })
}

const GENERI_SINGOLARE = ['us', 'a', 'um']
const GENERI_PLURALE = ['i', 'ae', 'a']

// Costruisce le 6 Forma di un tempo perifrastico passivo (participio +
// forma di "sum"): standard è il maschile, le altre due varianti di genere
// sono accettate (regola 5 di CLAUDE.md).
export function costruisciPerifrastico(
  verbo: string,
  modo: Modo,
  tempo: Tempo,
  temaSupino: string,
  formeSum: readonly string[],
): Forma[] {
  return PERSONE.map(({ persona, numero }, i) => {
    const generi = numero === 'singolare' ? GENERI_SINGOLARE : GENERI_PLURALE
    const accettate = generi.map((g) => `${temaSupino}${g} ${formeSum[i]}`)
    const analisi: Analisi = { verbo, modo, tempo, diatesi: 'passiva', persona, numero }
    return { analisi, standard: accettate[0], accettate }
  })
}

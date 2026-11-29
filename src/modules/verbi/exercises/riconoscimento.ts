// Logica pura dell'esercizio di riconoscimento: creazione delle domande,
// ricerca di tutte le analisi valide per la forma mostrata (anche quando è
// ambigua, es. "regam") e controllo della scelta dell'utente. Separata
// dall'interfaccia (src/ui/verbi/Riconoscimento.tsx) così è testabile da sola.
import { mescola } from '../../../core/casuale.ts'
import type { EsitoDomanda } from '../../../core/punteggio.ts'
import { normalizza } from '../../../core/normalizzazione.ts'
import { formattaDomandaRiconoscimento } from '../etichette.ts'
import type { Analisi, Diatesi, Modo, Numero, Persona, Tempo, VerboDati } from '../engine/index.ts'
import { costruisciIndice } from '../engine/index.ts'
import type { FiltriForme, FormaConVerbo } from '../filtri.ts'
import { formeCorrispondenti } from '../filtri.ts'

// Pesca numeroDomande forme dal mazzo ammesso dai filtri, mescolando; quando
// il mazzo finisce lo rimescola e continua, così le ripetizioni (quando le
// forme disponibili sono meno delle domande richieste) non capitano quasi
// mai una dopo l'altra. Identica a creaDomande di produzione.ts.
export function creaDomande(
  verbi: readonly VerboDati[],
  filtri: FiltriForme,
  numeroDomande: number,
): FormaConVerbo[] {
  const mazzoBase = formeCorrispondenti(verbi, filtri)
  if (mazzoBase.length === 0) return []

  const domande: FormaConVerbo[] = []
  let mazzo: FormaConVerbo[] = []
  let precedente: FormaConVerbo | null = null
  while (domande.length < numeroDomande) {
    if (mazzo.length === 0) {
      mazzo = mescola(mazzoBase)
      const ultimo = mazzo.length - 1
      if (mazzo[ultimo] === precedente) {
        ;[mazzo[ultimo], mazzo[0]] = [mazzo[0], mazzo[ultimo]]
      }
    }
    precedente = mazzo.pop()!
    domande.push(precedente)
  }
  return domande
}

export interface AnalisiScelta {
  persona: Persona
  numero: Numero
  modo: Modo
  tempo: Tempo
  diatesi: Diatesi
}

// Tutte le analisi valide per la forma mostrata, limitate allo stesso verbo
// (l'utente indovina persona/numero/modo/tempo/diatesi, non il verbo): per
// una forma ambigua come "regam" (rego) restituisce sia il futuro indicativo
// sia il congiuntivo presente.
export function analisiValide(domanda: FormaConVerbo): Analisi[] {
  const indice = costruisciIndice([domanda.verbo])
  const chiave = normalizza(domanda.forma.standard)
  return indice.get(chiave) ?? [domanda.forma.analisi]
}

export function scelteCorrispondono(analisi: Analisi, scelta: AnalisiScelta): boolean {
  return (
    analisi.persona === scelta.persona &&
    analisi.numero === scelta.numero &&
    analisi.modo === scelta.modo &&
    analisi.tempo === scelta.tempo &&
    analisi.diatesi === scelta.diatesi
  )
}

export interface RisultatoRiconoscimento extends EsitoDomanda {
  domandaTesto: string
  formaTesto: string
  analisiValide: Analisi[]
  sceltaUtente: AnalisiScelta | null
  saltata: boolean
  // L'analisi della forma effettivamente mostrata (distinta da
  // analisiValide, che per le forme ambigue ne elenca più di una): serve a
  // registrare il tentativo nel registro dei progressi (Fase 5).
  analisiDomanda: Analisi
}

// scelta è null quando l'utente ha premuto "Non lo so" invece di scegliere.
export function creaRisultato(domanda: FormaConVerbo, scelta: AnalisiScelta | null): RisultatoRiconoscimento {
  const valide = analisiValide(domanda)
  const corretta = scelta !== null && valide.some((a) => scelteCorrispondono(a, scelta))
  return {
    domandaTesto: formattaDomandaRiconoscimento(domanda.verbo, domanda.forma.standard),
    formaTesto: domanda.forma.standard,
    analisiValide: valide,
    sceltaUtente: scelta,
    saltata: scelta === null,
    analisiDomanda: domanda.forma.analisi,
    corretta,
  }
}

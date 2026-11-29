// Logica pura dell'esercizio di produzione: creazione delle domande,
// controllo della risposta e costruzione del risultato da mostrare nel
// riepilogo. Separata dall'interfaccia (src/ui/verbi/Produzione.tsx) così è
// testabile da sola.
import { mescola } from '../../../core/casuale.ts'
import type { EsitoDomanda } from '../../../core/punteggio.ts'
import { normalizza } from '../../../core/normalizzazione.ts'
import { formattaDomanda } from '../etichette.ts'
import type { Analisi, Forma, VerboDati } from '../engine/index.ts'
import { generaVerbo } from '../engine/index.ts'
import type { FiltriForme, FormaConVerbo } from '../filtri.ts'
import { formeCorrispondenti } from '../filtri.ts'

// Pesca numeroDomande forme dal mazzo ammesso dai filtri, mescolando; quando
// il mazzo finisce lo rimescola e continua, così le ripetizioni (quando le
// forme disponibili sono meno delle domande richieste) non capitano quasi
// mai una dopo l'altra.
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
      // Evita che la prima carta pescata dal nuovo mazzo sia la stessa
      // appena pescata dalla fine del mazzo precedente.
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

export interface EsitoRisposta {
  corretta: boolean
  // true se la risposta corrisponde a una grafia accettata diversa da
  // quella standard, per una vera variante (es. "amavere" per "amaverunt").
  // I generi della perifrastica (es. "amata sum" per "amatus sum") non
  // contano come varianti: sono semplicemente corretti.
  variante: boolean
  // true se la domanda è stata saltata con "Non lo so": conta come errore.
  saltata: boolean
}

// Il perfetto, il piuccheperfetto e il futuro anteriore passivi sono
// perifrastici (participio + sum): le tre grafie di genere in
// forma.accettate non sono "varianti" nel senso della regola 6 di
// CLAUDE.md, solo generi diversi della stessa forma standard.
function ePerifrastica(analisi: Analisi): boolean {
  return (
    analisi.diatesi === 'passiva' &&
    (analisi.tempo === 'perfetto' || analisi.tempo === 'piuccheperfetto' || analisi.tempo === 'futuroAnteriore')
  )
}

// risposta è null quando l'utente ha premuto "Non lo so" invece di scrivere.
export function valutaRisposta(forma: Forma, risposta: string | null): EsitoRisposta {
  if (risposta === null) return { corretta: false, variante: false, saltata: true }

  const normalizzata = normalizza(risposta)
  if (normalizzata === normalizza(forma.standard)) {
    return { corretta: true, variante: false, saltata: false }
  }
  if (forma.accettate.some((accettata) => normalizza(accettata) === normalizzata)) {
    return { corretta: true, variante: !ePerifrastica(forma.analisi), saltata: false }
  }
  return { corretta: false, variante: false, saltata: false }
}

export interface RisultatoProduzione extends EsitoDomanda {
  domandaTesto: string
  formaStandard: string
  rispostaUtente: string | null
  variante: boolean
  saltata: boolean
  // Identificano la forma chiesta (verbo + analisi grammaticale): servono a
  // registrare il tentativo nel registro dei progressi (Fase 5), non
  // all'interfaccia dell'esercizio.
  verboId: string
  analisi: Analisi
}

function ordinePersona(forma: Forma): number {
  const base = forma.analisi.numero === 'singolare' ? 0 : 3
  return base + (Number(forma.analisi.persona) - 1)
}

// Le 6 forme (una per persona) dello stesso modo/tempo/diatesi della domanda,
// in ordine di persona: per mostrare la tabella completa nella correzione,
// con la riga chiesta evidenziata.
export function formeStessoTempo(verbo: VerboDati, analisi: Analisi): Forma[] {
  return generaVerbo(verbo)
    .filter(
      (f) =>
        f.analisi.modo === analisi.modo &&
        f.analisi.tempo === analisi.tempo &&
        f.analisi.diatesi === analisi.diatesi,
    )
    .sort((a, b) => ordinePersona(a) - ordinePersona(b))
}

export function creaRisultato(
  verbo: VerboDati,
  forma: Forma,
  risposta: string | null,
): RisultatoProduzione {
  const esito = valutaRisposta(forma, risposta)
  return {
    domandaTesto: formattaDomanda(verbo, forma.analisi),
    formaStandard: forma.standard,
    rispostaUtente: risposta,
    verboId: verbo.id,
    analisi: forma.analisi,
    ...esito,
  }
}

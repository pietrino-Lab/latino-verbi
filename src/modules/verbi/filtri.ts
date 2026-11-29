// Funzioni pure per filtrare verbi e forme in base alle impostazioni di
// sessione. Separate dai componenti UI così sono testabili da sole, e
// riusabili dalle Fasi 3-4 per generare le domande vere.
import { generaVerbo } from './engine/index.ts'
import type { Coniugazione, Diatesi, Forma, Modo, Tempo, VerboDati } from './engine/index.ts'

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

export interface FormaConVerbo {
  verbo: VerboDati
  forma: Forma
}

// Le forme generate dal motore che corrispondono ai filtri di modo/tempo/
// diatesi, con il verbo a cui appartengono: ognuna è una possibile domanda
// (una combinazione verbo+analisi), non le singole grafie accettate.
export function formeCorrispondenti(
  verbi: readonly VerboDati[],
  filtri: FiltriForme,
): FormaConVerbo[] {
  const risultato: FormaConVerbo[] = []
  for (const verbo of verbi) {
    for (const forma of generaVerbo(verbo)) {
      const { modo, tempo, diatesi } = forma.analisi
      if (
        filtri.modi.includes(modo) &&
        filtri.tempi.includes(tempo) &&
        filtri.diatesi.includes(diatesi)
      ) {
        risultato.push({ verbo, forma })
      }
    }
  }
  return risultato
}

// Quante forme (vedi formeCorrispondenti) corrispondono ai filtri scelti.
export function contaFormeCorrispondenti(
  verbi: readonly VerboDati[],
  filtri: FiltriForme,
): number {
  return formeCorrispondenti(verbi, filtri).length
}

export interface SelezioneVerbi {
  coniugazioni: readonly Coniugazione[]
  modalitaVerbi: 'tutti' | 'scegli'
  verbiSelezionati: readonly string[]
}

// I verbi davvero coinvolti nella sessione: quelli delle coniugazioni scelte,
// ridotti alla selezione manuale se modalitaVerbi è 'scegli'. Usata sia da
// Impostazioni (per il riepilogo) sia dagli esercizi (per generare le
// domande), così le due parti restano sempre coerenti.
export function verbiEffettivi(
  tutti: readonly VerboDati[],
  selezione: SelezioneVerbi,
): VerboDati[] {
  const dellaConiugazioneScelta = verbiPerConiugazioni(tutti, selezione.coniugazioni)
  if (selezione.modalitaVerbi === 'tutti') return dellaConiugazioneScelta
  const idSelezionati = new Set(selezione.verbiSelezionati)
  return dellaConiugazioneScelta.filter((v) => idSelezionati.has(v.id))
}

// Ordine in cui mostrare le coniugazioni nei filtri e negli elenchi.
export const ORDINE_CONIUGAZIONI: Coniugazione[] = ['1', '2', '3', '3-io', '4', 'irregolare']

export interface GruppoVerbi {
  coniugazione: Coniugazione
  verbi: VerboDati[]
}

// Raggruppa i verbi per coniugazione, nell'ordine di ORDINE_CONIUGAZIONI,
// omettendo i gruppi senza verbi (usato per i titoletti in "Scegli verbi").
export function raggruppaPerConiugazione(verbi: readonly VerboDati[]): GruppoVerbi[] {
  return ORDINE_CONIUGAZIONI.map((coniugazione) => ({
    coniugazione,
    verbi: verbi.filter((v) => v.coniugazione === coniugazione),
  })).filter((gruppo) => gruppo.verbi.length > 0)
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

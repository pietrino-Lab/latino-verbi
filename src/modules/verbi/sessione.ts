// Passaggio delle impostazioni scelte dalla pagina Impostazioni alla pagina
// dell'esercizio. La sessione attiva (sessioneAttiva) è solo in memoria:
// si perde se la pagina viene ricaricata, e in tal caso l'esercizio invita a
// tornare alle impostazioni (o, per il ripasso, alla pagina Progressi). Le
// ultime impostazioni scelte (ultimeImpostazioni), invece, sono anche
// salvate in localStorage (Fase 5), così restano anche dopo che il browser
// è stato chiuso e riaperto.
import { leggi, scrivi } from '../../core/storage.ts'
import type { Coniugazione, Diatesi, Modo, Tempo } from './engine/index.ts'
import type { FormaConVerbo } from './filtri.ts'

export interface ImpostazioniSalvate {
  modi: Modo[]
  tempi: Tempo[]
  diatesi: Diatesi[]
  coniugazioni: Coniugazione[]
  modalitaVerbi: 'tutti' | 'scegli'
  verbiSelezionati: string[]
  numeroDomande: number
}

export type SessioneCorrente =
  | { tipo: 'filtri'; impostazioni: ImpostazioniSalvate }
  | { tipo: 'ripasso'; mazzo: FormaConVerbo[] }

const CHIAVE_ULTIME_IMPOSTAZIONI = 'latino-verbi:ultime-impostazioni'

interface DatoImpostazioni {
  versione: 1
  dati: ImpostazioniSalvate
}

function eImpostazioniSalvate(v: unknown): v is ImpostazioniSalvate {
  if (typeof v !== 'object' || v === null) return false
  const i = v as Record<string, unknown>
  return (
    Array.isArray(i.modi) &&
    Array.isArray(i.tempi) &&
    Array.isArray(i.diatesi) &&
    Array.isArray(i.coniugazioni) &&
    (i.modalitaVerbi === 'tutti' || i.modalitaVerbi === 'scegli') &&
    Array.isArray(i.verbiSelezionati) &&
    typeof i.numeroDomande === 'number'
  )
}

function eDatoImpostazioni(v: unknown): v is DatoImpostazioni {
  if (typeof v !== 'object' || v === null) return false
  const dato = v as Record<string, unknown>
  return dato.versione === 1 && eImpostazioniSalvate(dato.dati)
}

let ultimeImpostazioni: ImpostazioniSalvate | null =
  leggi(CHIAVE_ULTIME_IMPOSTAZIONI, eDatoImpostazioni)?.dati ?? null
let sessioneAttiva: SessioneCorrente | null = null

// Chiamata quando si preme "Avvia" in Impostazioni: avvia la sessione e la
// ricorda, anche su localStorage, per "Nuova sessione" (che riapre
// Impostazioni con le stesse scelte) e per "Ripeti con le stesse
// impostazioni".
export function avviaSessione(impostazioni: ImpostazioniSalvate) {
  ultimeImpostazioni = impostazioni
  sessioneAttiva = { tipo: 'filtri', impostazioni }
  scrivi(CHIAVE_ULTIME_IMPOSTAZIONI, { versione: 1, dati: impostazioni })
}

// Chiamata da "Ripassa i tuoi errori" nella pagina Progressi: il mazzo è già
// pronto (le forme sbagliate), quindi bypassa del tutto Impostazioni. Non
// tocca ultimeImpostazioni: il ripasso non è "l'ultima scelta" da ricordare.
export function avviaRipasso(mazzo: FormaConVerbo[]) {
  sessioneAttiva = { tipo: 'ripasso', mazzo }
}

// Letta da Impostazioni all'apertura, per ripartire dalle scelte precedenti
// (se ce ne sono già state, anche in una visita precedente).
export function leggiUltimeImpostazioni(): ImpostazioniSalvate | null {
  return ultimeImpostazioni
}

// Letta dalla pagina dell'esercizio per generare le domande della sessione
// corrente.
export function leggiSessioneAttiva(): SessioneCorrente | null {
  return sessioneAttiva
}

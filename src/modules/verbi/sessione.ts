// Passaggio delle impostazioni scelte dalla pagina Impostazioni alla pagina
// dell'esercizio: un contenitore in memoria, non localStorage, perché è solo
// lo stato della sessione in corso (i progressi da conservare tra visite
// sono previsti nella Fase 5). Si perde se la pagina viene ricaricata: in tal
// caso l'esercizio invita a tornare alle impostazioni.
import type { Coniugazione, Diatesi, Modo, Tempo } from './engine/index.ts'

export interface ImpostazioniSalvate {
  modi: Modo[]
  tempi: Tempo[]
  diatesi: Diatesi[]
  coniugazioni: Coniugazione[]
  modalitaVerbi: 'tutti' | 'scegli'
  verbiSelezionati: string[]
  numeroDomande: number
}

let ultimeImpostazioni: ImpostazioniSalvate | null = null
let sessioneAttiva: ImpostazioniSalvate | null = null

// Chiamata quando si preme "Avvia" in Impostazioni: avvia la sessione e la
// ricorda anche per "Nuova sessione" (che riapre Impostazioni con le stesse
// scelte) e per "Ripeti con le stesse impostazioni".
export function avviaSessione(impostazioni: ImpostazioniSalvate) {
  ultimeImpostazioni = impostazioni
  sessioneAttiva = impostazioni
}

// Letta da Impostazioni all'apertura, per ripartire dalle scelte precedenti
// (se ce ne sono già state).
export function leggiUltimeImpostazioni(): ImpostazioniSalvate | null {
  return ultimeImpostazioni
}

// Letta dalla pagina dell'esercizio per generare le domande della sessione
// corrente.
export function leggiSessioneAttiva(): ImpostazioniSalvate | null {
  return sessioneAttiva
}

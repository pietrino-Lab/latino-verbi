// Progressi (Fase 5): registro delle forme tentate, storico delle sessioni,
// statistiche per tempo/modo e lista delle forme da ripassare. Ogni forma è
// identificata dalla sua Analisi (verbo + modo + tempo + diatesi + persona +
// numero): generaVerbo è deterministico, quindi non serve salvare testo, si
// può sempre rigenerare la Forma esatta a partire dall'Analisi.
import { leggi, scrivi } from '../../core/storage.ts'
import { mescola } from '../../core/casuale.ts'
import type { Analisi, Modo, Tempo, VerboDati } from './engine/index.ts'
import { generaVerbo, verbi } from './engine/index.ts'
import type { FormaConVerbo } from './filtri.ts'
import type { RisultatoProduzione } from './exercises/produzione.ts'
import type { RisultatoRiconoscimento } from './exercises/riconoscimento.ts'

export type EsercizioId = 'produzione' | 'riconoscimento'

export interface Tentativo {
  analisi: Analisi
  corretta: boolean
}

export interface VoceRegistro {
  esercizio: EsercizioId
  analisi: Analisi
  corretta: boolean
  data: string
}

export interface VoceStorico {
  data: string
  esercizioId: EsercizioId
  totale: number
  corrette: number
}

export interface StatisticaCella {
  modo: Modo
  tempo: Tempo
  tentate: number
  corrette: number
}

// Una cella di statistica per esercizio: a differenza del registro forme
// (che tiene solo l'ultimo tentativo, per il ripasso), qui tentate/corrette
// si accumulano su OGNI risposta data, anche risposte ripetute sulla stessa
// forma nella stessa sessione o in sessioni diverse — altrimenti sbagliare e
// poi indovinare la stessa forma farebbe sparire l'errore dalla statistica,
// mentre il riepilogo di fine sessione lo conta.
interface VoceStatistica {
  esercizio: EsercizioId
  modo: Modo
  tempo: Tempo
  tentate: number
  corrette: number
}

const CHIAVE_REGISTRO = 'latino-verbi:registro-forme'
const CHIAVE_STORICO = 'latino-verbi:storico-sessioni'
const CHIAVE_STATISTICHE = 'latino-verbi:statistiche-tempo-modo'
const MASSIMO_STORICO = 200
const MASSIMO_RIPASSO = 30

function eEsercizioId(v: unknown): v is EsercizioId {
  return v === 'produzione' || v === 'riconoscimento'
}

function eAnalisi(v: unknown): v is Analisi {
  if (typeof v !== 'object' || v === null) return false
  const a = v as Record<string, unknown>
  return (
    typeof a.verbo === 'string' &&
    typeof a.modo === 'string' &&
    typeof a.tempo === 'string' &&
    typeof a.diatesi === 'string' &&
    typeof a.persona === 'string' &&
    typeof a.numero === 'string'
  )
}

interface DatoRegistro {
  versione: 1
  voci: VoceRegistro[]
}

function eVoceRegistro(v: unknown): v is VoceRegistro {
  if (typeof v !== 'object' || v === null) return false
  const voce = v as Record<string, unknown>
  return (
    eEsercizioId(voce.esercizio) &&
    eAnalisi(voce.analisi) &&
    typeof voce.corretta === 'boolean' &&
    typeof voce.data === 'string'
  )
}

function eDatoRegistro(v: unknown): v is DatoRegistro {
  if (typeof v !== 'object' || v === null) return false
  const dato = v as Record<string, unknown>
  return dato.versione === 1 && Array.isArray(dato.voci) && dato.voci.every(eVoceRegistro)
}

interface DatoStorico {
  versione: 1
  sessioni: VoceStorico[]
}

function eVoceStorico(v: unknown): v is VoceStorico {
  if (typeof v !== 'object' || v === null) return false
  const voce = v as Record<string, unknown>
  return (
    typeof voce.data === 'string' &&
    eEsercizioId(voce.esercizioId) &&
    typeof voce.totale === 'number' &&
    typeof voce.corrette === 'number'
  )
}

function eDatoStorico(v: unknown): v is DatoStorico {
  if (typeof v !== 'object' || v === null) return false
  const dato = v as Record<string, unknown>
  return dato.versione === 1 && Array.isArray(dato.sessioni) && dato.sessioni.every(eVoceStorico)
}

interface DatoStatistiche {
  versione: 1
  voci: VoceStatistica[]
}

function eVoceStatistica(v: unknown): v is VoceStatistica {
  if (typeof v !== 'object' || v === null) return false
  const voce = v as Record<string, unknown>
  return (
    eEsercizioId(voce.esercizio) &&
    typeof voce.modo === 'string' &&
    typeof voce.tempo === 'string' &&
    typeof voce.tentate === 'number' &&
    typeof voce.corrette === 'number'
  )
}

function eDatoStatistiche(v: unknown): v is DatoStatistiche {
  if (typeof v !== 'object' || v === null) return false
  const dato = v as Record<string, unknown>
  return dato.versione === 1 && Array.isArray(dato.voci) && dato.voci.every(eVoceStatistica)
}

function leggiRegistro(): VoceRegistro[] {
  return leggi(CHIAVE_REGISTRO, eDatoRegistro)?.voci ?? []
}

function scriviRegistro(voci: VoceRegistro[]): void {
  scrivi(CHIAVE_REGISTRO, { versione: 1, voci })
}

function leggiStorico(): VoceStorico[] {
  return leggi(CHIAVE_STORICO, eDatoStorico)?.sessioni ?? []
}

function scriviStorico(sessioni: VoceStorico[]): void {
  scrivi(CHIAVE_STORICO, { versione: 1, sessioni })
}

function leggiStatistiche(): VoceStatistica[] {
  return leggi(CHIAVE_STATISTICHE, eDatoStatistiche)?.voci ?? []
}

function scriviStatistiche(voci: VoceStatistica[]): void {
  scrivi(CHIAVE_STATISTICHE, { versione: 1, voci })
}

function stessaForma(a: Analisi, b: Analisi): boolean {
  return (
    a.verbo === b.verbo &&
    a.modo === b.modo &&
    a.tempo === b.tempo &&
    a.diatesi === b.diatesi &&
    a.persona === b.persona &&
    a.numero === b.numero
  )
}

// Adattatori dai risultati di sessione (già prodotti dagli esercizi) al
// formato minimo richiesto dal registro.
export function tentativiDaProduzione(risultati: readonly RisultatoProduzione[]): Tentativo[] {
  return risultati.map((r) => ({ analisi: r.analisi, corretta: r.corretta }))
}

export function tentativiDaRiconoscimento(risultati: readonly RisultatoRiconoscimento[]): Tentativo[] {
  return risultati.map((r) => ({ analisi: r.analisiDomanda, corretta: r.corretta }))
}

// Aggiorna il registro forme (l'ultimo tentativo su una forma sostituisce il
// precedente, non si accumula: usato solo per il ripasso), accumula le
// statistiche per tempo/modo (qui invece OGNI risposta conta, anche se
// ripetuta sulla stessa forma) e accoda una voce allo storico sessioni
// (troncato alle ultime MASSIMO_STORICO). Una sola lettura/scrittura per
// chiave, non una per tentativo.
export function registraSessione(esercizioId: EsercizioId, tentativi: readonly Tentativo[]): void {
  if (tentativi.length === 0) return

  const registro = leggiRegistro()
  const data = new Date().toISOString()
  for (const tentativo of tentativi) {
    const indice = registro.findIndex(
      (voce) => voce.esercizio === esercizioId && stessaForma(voce.analisi, tentativo.analisi),
    )
    const voce: VoceRegistro = { esercizio: esercizioId, analisi: tentativo.analisi, corretta: tentativo.corretta, data }
    if (indice === -1) registro.push(voce)
    else registro[indice] = voce
  }
  scriviRegistro(registro)

  const statistiche = leggiStatistiche()
  for (const tentativo of tentativi) {
    const indice = statistiche.findIndex(
      (voce) =>
        voce.esercizio === esercizioId && voce.modo === tentativo.analisi.modo && voce.tempo === tentativo.analisi.tempo,
    )
    if (indice === -1) {
      statistiche.push({
        esercizio: esercizioId,
        modo: tentativo.analisi.modo,
        tempo: tentativo.analisi.tempo,
        tentate: 1,
        corrette: tentativo.corretta ? 1 : 0,
      })
    } else {
      statistiche[indice].tentate += 1
      if (tentativo.corretta) statistiche[indice].corrette += 1
    }
  }
  scriviStatistiche(statistiche)

  const storico = leggiStorico()
  storico.push({
    data,
    esercizioId,
    totale: tentativi.length,
    corrette: tentativi.filter((t) => t.corretta).length,
  })
  scriviStorico(storico.slice(-MASSIMO_STORICO))
}

export function leggiRegistroFormeDa(esercizioId: EsercizioId): VoceRegistro[] {
  return leggiRegistro().filter((voce) => voce.esercizio === esercizioId)
}

// Percentuali per tempo/modo (diatesi aggregata dentro ogni cella), solo per
// l'esercizio indicato: contano tutte le risposte date, anche quelle
// ripetute sulla stessa forma (coerente col punteggio di fine sessione).
export function calcolaStatistichePerTempoModo(esercizioId: EsercizioId): StatisticaCella[] {
  return leggiStatistiche()
    .filter((voce) => voce.esercizio === esercizioId)
    .map(({ modo, tempo, tentate, corrette }) => ({ modo, tempo, tentate, corrette }))
}

export function leggiStoricoSessioni(): VoceStorico[] {
  return leggiStorico()
}

function formaDaAnalisi(analisi: Analisi): FormaConVerbo | null {
  const verbo = verbi.find((v: VerboDati) => v.id === analisi.verbo)
  if (!verbo) return null
  const forma = generaVerbo(verbo).find((f) => stessaForma(f.analisi, analisi))
  return forma ? { verbo, forma } : null
}

// Tutte le forme il cui ultimo tentativo in questo esercizio è stato
// sbagliato, rigenerate, mescolate e limitate a MASSIMO_RIPASSO.
export function leggiFormeDaRipassare(esercizioId: EsercizioId): FormaConVerbo[] {
  const sbagliate = leggiRegistroFormeDa(esercizioId)
    .filter((voce) => !voce.corretta)
    .map((voce) => formaDaAnalisi(voce.analisi))
    .filter((f): f is FormaConVerbo => f !== null)
  return mescola(sbagliate).slice(0, MASSIMO_RIPASSO)
}

// Svuota registro forme, statistiche e storico sessioni. Non tocca le
// ultime impostazioni ricordate: sono una comodità separata dai progressi.
export function azzeraProgressi(): void {
  scriviRegistro([])
  scriviStatistiche([])
  scriviStorico([])
}


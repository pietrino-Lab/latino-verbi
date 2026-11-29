import { useEffect, useRef, useState } from 'react'
import { mescola } from '../../core/casuale.ts'
import { creaRiepilogo } from '../../core/punteggio.ts'
import type { Diatesi, Modo, Numero, Persona, Tempo } from '../../modules/verbi/engine/index.ts'
import { verbi } from '../../modules/verbi/engine/index.ts'
import {
  type AnalisiScelta,
  creaDomande,
  creaRisultato,
  type RisultatoRiconoscimento,
} from '../../modules/verbi/exercises/riconoscimento.ts'
import { formattaAnalisi, formattaDomandaRiconoscimento } from '../../modules/verbi/etichette.ts'
import { verbiEffettivi } from '../../modules/verbi/filtri.ts'
import type { FormaConVerbo } from '../../modules/verbi/filtri.ts'
import { registraSessione, tentativiDaRiconoscimento } from '../../modules/verbi/progressi.ts'
import { leggiSessioneAttiva } from '../../modules/verbi/sessione.ts'
import { Chip } from '../components/Chip.tsx'
import { Layout } from '../Layout.tsx'
import { vaiA } from '../useHashRoute.ts'

interface RiconoscimentoProps {
  esercizioId: string
  esercizioNome: string
}

const PERSONE: Persona[] = ['1', '2', '3']
const NUMERI: Numero[] = ['singolare', 'plurale']
const MODI: Modo[] = ['indicativo', 'congiuntivo']
const TEMPI: Tempo[] = ['presente', 'imperfetto', 'futuro', 'perfetto', 'piuccheperfetto', 'futuroAnteriore']
const DIATESI: Diatesi[] = ['attiva', 'passiva']

const ETICHETTE_TEMPO_CHIP: Record<Tempo, string> = {
  presente: 'Presente',
  imperfetto: 'Imperfetto',
  futuro: 'Futuro',
  perfetto: 'Perfetto',
  piuccheperfetto: 'Piuccheperfetto',
  futuroAnteriore: 'Futuro anteriore',
}

// Genera il mazzo di domande della sessione corrente, leggendo le
// impostazioni salvate quando si è premuto "Avvia" (o "Ripeti"), oppure il
// mazzo già pronto se si tratta di una sessione di ripasso.
function generaDomande(): FormaConVerbo[] {
  const sessione = leggiSessioneAttiva()
  if (!sessione) return []
  if (sessione.tipo === 'ripasso') return mescola(sessione.mazzo)
  const verbiScelti = verbiEffettivi(verbi, sessione.impostazioni)
  return creaDomande(verbiScelti, sessione.impostazioni, sessione.impostazioni.numeroDomande)
}

type Stato = 'domanda' | 'feedback' | 'fine'

export function Riconoscimento({ esercizioId, esercizioNome }: RiconoscimentoProps) {
  const sessione = leggiSessioneAttiva()
  const [domande, setDomande] = useState<FormaConVerbo[]>(generaDomande)
  const [indice, setIndice] = useState(0)
  const [scelta, setScelta] = useState<Partial<AnalisiScelta>>({})
  const [stato, setStato] = useState<Stato>('domanda')
  const [risultati, setRisultati] = useState<RisultatoRiconoscimento[]>([])
  const salvataggioFatto = useRef(false)

  // Registra la sessione nei progressi una sola volta quando finisce (vedi
  // lo stesso meccanismo in Produzione.tsx).
  useEffect(() => {
    if (stato !== 'fine') {
      salvataggioFatto.current = false
      return
    }
    if (salvataggioFatto.current) return
    salvataggioFatto.current = true
    registraSessione('riconoscimento', tentativiDaRiconoscimento(risultati))
  }, [stato, risultati])

  if (!sessione) {
    return (
      <Layout titolo={esercizioNome} indietro="#/verbi">
        <p>Nessuna sessione in corso.</p>
        <button
          type="button"
          className="pulsante-primario"
          onClick={() => vaiA(`#/verbi/${esercizioId}/impostazioni`)}
        >
          Vai alle impostazioni
        </button>
      </Layout>
    )
  }

  if (domande.length === 0) {
    return (
      <Layout titolo={esercizioNome} indietro="#/verbi">
        <p>Nessuna forma corrisponde alle impostazioni scelte.</p>
        <button
          type="button"
          className="pulsante-primario"
          onClick={() => vaiA(`#/verbi/${esercizioId}/impostazioni`)}
        >
          Torna alle impostazioni
        </button>
      </Layout>
    )
  }

  if (stato === 'fine') {
    const riepilogo = creaRiepilogo(risultati)
    const percentuale = Math.round((riepilogo.corrette / riepilogo.totale) * 100)

    function ripeti() {
      setDomande(generaDomande())
      setIndice(0)
      setScelta({})
      setRisultati([])
      setStato('domanda')
    }

    return (
      <Layout titolo={esercizioNome} indietro="#/verbi">
        <section className="riepilogo-finale">
          <h2>Sessione completata</h2>
          <p>
            {riepilogo.corrette} / {riepilogo.totale} risposte corrette ({percentuale}%)
          </p>

          {riepilogo.errori.length > 0 && (
            <>
              <h3>Errori</h3>
              <ul className="lista-errori">
                {riepilogo.errori.map((errore, i) => (
                  <li key={i}>
                    <p>{errore.domandaTesto}</p>
                    <p>
                      {errore.saltata ? 'hai scelto: Non lo so' : `hai scelto: ${formattaAnalisi(errore.sceltaUtente!)}`}
                    </p>
                    <p>
                      {errore.analisiValide.length > 1 ? 'analisi corrette: ' : 'analisi corretta: '}
                      {errore.analisiValide.map(formattaAnalisi).join(' — oppure — ')}
                    </p>
                  </li>
                ))}
              </ul>
            </>
          )}

          <div className="pulsanti-riepilogo">
            <button type="button" className="pulsante-secondario" onClick={ripeti}>
              Ripeti con le stesse impostazioni
            </button>
            <button
              type="button"
              className="pulsante-secondario"
              onClick={() => vaiA(`#/verbi/${esercizioId}/impostazioni`)}
            >
              Nuova sessione
            </button>
          </div>
        </section>
      </Layout>
    )
  }

  const domandaCorrente = domande[indice]
  const ultimoRisultato = risultati[risultati.length - 1]
  const sceltaCompleta =
    scelta.persona !== undefined &&
    scelta.numero !== undefined &&
    scelta.modo !== undefined &&
    scelta.tempo !== undefined &&
    scelta.diatesi !== undefined

  function confermaScelta(valore: AnalisiScelta | null) {
    const risultato = creaRisultato(domandaCorrente, valore)
    setRisultati((prev) => [...prev, risultato])
    setStato('feedback')
  }

  function avanti() {
    if (indice + 1 < domande.length) {
      setIndice((i) => i + 1)
      setScelta({})
      setStato('domanda')
    } else {
      setStato('fine')
    }
  }

  function aggiorna<K extends keyof AnalisiScelta>(campo: K, valore: AnalisiScelta[K]) {
    setScelta((prev) => ({ ...prev, [campo]: valore }))
  }

  const messaggioEsito =
    stato === 'feedback' && ultimoRisultato
      ? ultimoRisultato.saltata
        ? 'Hai saltato questa domanda'
        : ultimoRisultato.corretta
          ? 'Corretto!'
          : 'Sbagliato'
      : null

  const esitoClasse =
    stato === 'feedback' && ultimoRisultato ? (ultimoRisultato.corretta ? 'esito-corretto' : 'esito-sbagliato') : ''

  return (
    <Layout titolo={esercizioNome} indietro="#/verbi">
      <p className="contatore-domande">
        Domanda {indice + 1} di {domande.length}
      </p>

      <section className="esercizio-domanda">
        <p>{formattaDomandaRiconoscimento(domandaCorrente.verbo, domandaCorrente.forma.standard)}</p>
      </section>

      {stato === 'domanda' && (
        <>
          <div className="gruppo-filtro">
            <h2>Persona</h2>
            <div className="chip-righe">
              {PERSONE.map((p) => (
                <Chip key={p} selezionato={scelta.persona === p} onClick={() => aggiorna('persona', p)}>
                  {p}ª
                </Chip>
              ))}
            </div>
          </div>

          <div className="gruppo-filtro">
            <h2>Numero</h2>
            <div className="chip-righe">
              {NUMERI.map((n) => (
                <Chip key={n} selezionato={scelta.numero === n} onClick={() => aggiorna('numero', n)}>
                  {n === 'singolare' ? 'Singolare' : 'Plurale'}
                </Chip>
              ))}
            </div>
          </div>

          <div className="gruppo-filtro">
            <h2>Modo</h2>
            <div className="chip-righe">
              {MODI.map((m) => (
                <Chip key={m} selezionato={scelta.modo === m} onClick={() => aggiorna('modo', m)}>
                  {m === 'indicativo' ? 'Indicativo' : 'Congiuntivo'}
                </Chip>
              ))}
            </div>
          </div>

          <div className="gruppo-filtro">
            <h2>Tempo</h2>
            <div className="chip-righe">
              {TEMPI.map((t) => (
                <Chip key={t} selezionato={scelta.tempo === t} onClick={() => aggiorna('tempo', t)}>
                  {ETICHETTE_TEMPO_CHIP[t]}
                </Chip>
              ))}
            </div>
          </div>

          <div className="gruppo-filtro">
            <h2>Diatesi</h2>
            <div className="chip-righe">
              {DIATESI.map((d) => (
                <Chip key={d} selezionato={scelta.diatesi === d} onClick={() => aggiorna('diatesi', d)}>
                  {d === 'attiva' ? 'Attivo' : 'Passivo'}
                </Chip>
              ))}
            </div>
          </div>

          <div className="pulsanti-domanda">
            <button
              type="button"
              className="pulsante-primario"
              disabled={!sceltaCompleta}
              onClick={() => confermaScelta(scelta as AnalisiScelta)}
            >
              Verifica
            </button>
            <button type="button" className="pulsante-secondario" onClick={() => confermaScelta(null)}>
              Non lo so
            </button>
          </div>
        </>
      )}

      {stato === 'feedback' && ultimoRisultato && (
        <section className={`esercizio-feedback ${esitoClasse}`} aria-live="polite">
          <p className="esercizio-esito">{messaggioEsito}</p>
          {!ultimoRisultato.saltata && <p>Hai scelto: {formattaAnalisi(ultimoRisultato.sceltaUtente!)}</p>}
          <p>
            {ultimoRisultato.analisiValide.length > 1 ? 'Analisi corrette: ' : 'Analisi corretta: '}
            {ultimoRisultato.analisiValide.map(formattaAnalisi).join(' — oppure — ')}
          </p>
          <button type="button" className="pulsante-primario" onClick={avanti}>
            Avanti
          </button>
        </section>
      )}
    </Layout>
  )
}

import { useEffect, useRef, useState } from 'react'
import type { KeyboardEvent } from 'react'
import { creaRiepilogo } from '../../core/punteggio.ts'
import { verbi } from '../../modules/verbi/engine/index.ts'
import {
  creaDomande,
  creaRisultato,
  formeStessoTempo,
  type RisultatoProduzione,
} from '../../modules/verbi/exercises/produzione.ts'
import { formattaDomanda } from '../../modules/verbi/etichette.ts'
import { verbiEffettivi } from '../../modules/verbi/filtri.ts'
import type { FormaConVerbo } from '../../modules/verbi/filtri.ts'
import { leggiSessioneAttiva } from '../../modules/verbi/sessione.ts'
import { Layout } from '../Layout.tsx'
import { vaiA } from '../useHashRoute.ts'

interface ProduzioneProps {
  esercizioId: string
  esercizioNome: string
}

// Genera il mazzo di domande della sessione corrente, leggendo le
// impostazioni salvate quando si è premuto "Avvia" (o "Ripeti").
function generaDomande(): FormaConVerbo[] {
  const sessione = leggiSessioneAttiva()
  if (!sessione) return []
  const verbiScelti = verbiEffettivi(verbi, sessione)
  return creaDomande(verbiScelti, sessione, sessione.numeroDomande)
}

type Stato = 'domanda' | 'feedback' | 'fine'

export function Produzione({ esercizioId, esercizioNome }: ProduzioneProps) {
  const sessione = leggiSessioneAttiva()
  const [domande, setDomande] = useState<FormaConVerbo[]>(generaDomande)
  const [indice, setIndice] = useState(0)
  const [valore, setValore] = useState('')
  const [stato, setStato] = useState<Stato>('domanda')
  const [risultati, setRisultati] = useState<RisultatoProduzione[]>([])
  const inputRef = useRef<HTMLInputElement>(null)

  // Il campo resta sempre a fuoco (anche durante il feedback, in sola
  // lettura): così Invio funziona sia per confermare la risposta sia per
  // passare alla domanda successiva, qualunque pulsante si sia cliccato.
  useEffect(() => {
    inputRef.current?.focus()
  }, [stato, indice])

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
      setValore('')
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
                      {errore.saltata ? 'hai scelto: Non lo so' : `hai scritto: "${errore.rispostaUtente}"`} — corretta:{' '}
                      {errore.formaStandard}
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
  const rispostaVuota = valore.trim() === ''
  const ultimoRisultato = risultati[risultati.length - 1]

  function confermaRisposta(risposta: string | null) {
    const risultato = creaRisultato(domandaCorrente.verbo, domandaCorrente.forma, risposta)
    setRisultati((prev) => [...prev, risultato])
    setStato('feedback')
  }

  function avanti() {
    if (indice + 1 < domande.length) {
      setIndice((i) => i + 1)
      setValore('')
      setStato('domanda')
    } else {
      setStato('fine')
    }
  }

  function gestisciTastiera(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key !== 'Enter') return
    e.preventDefault()
    if (stato === 'domanda') {
      if (!rispostaVuota) confermaRisposta(valore)
    } else {
      avanti()
    }
  }

  const messaggioEsito =
    stato === 'feedback' && ultimoRisultato
      ? ultimoRisultato.saltata
        ? 'Hai saltato questa domanda'
        : !ultimoRisultato.corretta
          ? 'Sbagliato'
          : ultimoRisultato.variante
            ? `Corretto — variante di ${ultimoRisultato.formaStandard}`
            : 'Corretto!'
      : null

  const esitoClasse =
    stato === 'feedback' && ultimoRisultato ? (ultimoRisultato.corretta ? 'esito-corretto' : 'esito-sbagliato') : ''

  return (
    <Layout titolo={esercizioNome} indietro="#/verbi">
      <p className="contatore-domande">
        Domanda {indice + 1} di {domande.length}
      </p>

      <section className="esercizio-domanda">
        <p>{formattaDomanda(domandaCorrente.verbo, domandaCorrente.forma.analisi)}</p>
      </section>

      <input
        ref={inputRef}
        aria-label="Risposta"
        className="esercizio-input"
        type="text"
        value={valore}
        onChange={(e) => setValore(e.target.value)}
        onKeyDown={gestisciTastiera}
        readOnly={stato === 'feedback'}
        autoCorrect="off"
        autoCapitalize="none"
        autoComplete="off"
        spellCheck={false}
      />

      {stato === 'domanda' && (
        <div className="pulsanti-domanda">
          <button
            type="button"
            className="pulsante-primario"
            disabled={rispostaVuota}
            onClick={() => confermaRisposta(valore)}
          >
            Conferma
          </button>
          <button type="button" className="pulsante-secondario" onClick={() => confermaRisposta(null)}>
            Non lo so
          </button>
        </div>
      )}

      {stato === 'feedback' && ultimoRisultato && (
        <section className={`esercizio-feedback ${esitoClasse}`} aria-live="polite">
          <p className="esercizio-esito">{messaggioEsito}</p>
          {!ultimoRisultato.corretta && (
            <>
              {!ultimoRisultato.saltata && <p>Hai scritto: {ultimoRisultato.rispostaUtente}</p>}
              <p>Risposta corretta: {ultimoRisultato.formaStandard}</p>
            </>
          )}
          <table className="tabella-forme">
            <tbody>
              {formeStessoTempo(domandaCorrente.verbo, domandaCorrente.forma.analisi).map((f) => {
                const chiesta =
                  f.analisi.persona === domandaCorrente.forma.analisi.persona &&
                  f.analisi.numero === domandaCorrente.forma.analisi.numero
                return (
                  <tr key={`${f.analisi.persona}-${f.analisi.numero}`} className={chiesta ? 'riga-chiesta' : ''}>
                    <td>
                      {f.analisi.persona}ª {f.analisi.numero}
                    </td>
                    <td>{f.standard}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
          <button type="button" className="pulsante-primario" onClick={avanti}>
            Avanti
          </button>
        </section>
      )}
    </Layout>
  )
}

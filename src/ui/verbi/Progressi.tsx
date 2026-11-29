import { useState } from 'react'
import type { Modo, Tempo } from '../../modules/verbi/engine/index.ts'
import { ETICHETTE_MODO, ETICHETTE_TEMPO } from '../../modules/verbi/etichette.ts'
import { moduloVerbi } from '../../modules/verbi/index.ts'
import {
  azzeraProgressi,
  calcolaStatistichePerTempoModo,
  leggiFormeDaRipassare,
  leggiStoricoSessioni,
  type EsercizioId,
} from '../../modules/verbi/progressi.ts'
import { avviaRipasso } from '../../modules/verbi/sessione.ts'
import { Layout } from '../Layout.tsx'
import { vaiA } from '../useHashRoute.ts'

const ESERCIZI: EsercizioId[] = ['produzione', 'riconoscimento']

// Ordine in cui mostrare le righe delle tabelle per tempo/modo: solo le
// combinazioni che l'app propone davvero (il congiuntivo non ha futuro né
// futuro anteriore, vedi CLAUDE.md).
const ORDINE_CELLE: { modo: Modo; tempo: Tempo }[] = [
  { modo: 'indicativo', tempo: 'presente' },
  { modo: 'indicativo', tempo: 'imperfetto' },
  { modo: 'indicativo', tempo: 'futuro' },
  { modo: 'indicativo', tempo: 'perfetto' },
  { modo: 'indicativo', tempo: 'piuccheperfetto' },
  { modo: 'indicativo', tempo: 'futuroAnteriore' },
  { modo: 'congiuntivo', tempo: 'presente' },
  { modo: 'congiuntivo', tempo: 'imperfetto' },
  { modo: 'congiuntivo', tempo: 'perfetto' },
  { modo: 'congiuntivo', tempo: 'piuccheperfetto' },
]

function nomeEsercizio(esercizioId: EsercizioId): string {
  return moduloVerbi.esercizi.find((e) => e.id === esercizioId)?.nome ?? esercizioId
}

function formattaData(dataIso: string): string {
  return new Date(dataIso).toLocaleString('it-IT', { dateStyle: 'short', timeStyle: 'short' })
}

export function Progressi() {
  // Un contatore che forza il ri-render (e quindi una nuova chiamata a
  // leggiStoricoSessioni ecc.) dopo "Azzera progressi": le funzioni di
  // progressi.ts non sono reattive da sole, leggono da localStorage ogni
  // volta che vengono chiamate.
  const [, setVersione] = useState(0)

  function ripassa(esercizioId: EsercizioId) {
    avviaRipasso(leggiFormeDaRipassare(esercizioId))
    vaiA(`#/verbi/${esercizioId}/sessione`)
  }

  function azzera() {
    const confermato = window.confirm(
      'Sei sicuro di voler azzerare tutti i progressi salvati su questo dispositivo? Questa azione non si può annullare.',
    )
    if (!confermato) return
    azzeraProgressi()
    setVersione((v) => v + 1)
  }

  const storico = leggiStoricoSessioni()
  const ultimeSessioni = [...storico].reverse().slice(0, 10)

  return (
    <Layout titolo="Progressi" indietro="#/verbi">
      <p className="nota-piccola">
        I progressi sono salvati solo su questo dispositivo: non sono sincronizzati con altri telefoni o computer.
      </p>

      <section className="gruppo-filtro">
        <h2>Sessioni recenti</h2>
        {ultimeSessioni.length === 0 ? (
          <p>Non hai ancora completato nessuna sessione.</p>
        ) : (
          <ul className="lista-errori">
            {ultimeSessioni.map((sessione, i) => (
              <li key={i}>
                <p>
                  {formattaData(sessione.data)} — {nomeEsercizio(sessione.esercizioId)}
                </p>
                <p>
                  {sessione.corrette} / {sessione.totale} risposte corrette (
                  {Math.round((sessione.corrette / sessione.totale) * 100)}%)
                </p>
              </li>
            ))}
          </ul>
        )}
      </section>

      {ESERCIZI.map((esercizioId) => {
        const statistiche = calcolaStatistichePerTempoModo(esercizioId)
        const righe = ORDINE_CELLE.map((o) => ({
          ...o,
          cella: statistiche.find((s) => s.modo === o.modo && s.tempo === o.tempo),
        }))
        const haDati = righe.some((r) => r.cella && r.cella.tentate > 0)
        const daRipassare = leggiFormeDaRipassare(esercizioId)

        return (
          <section className="gruppo-filtro" key={esercizioId}>
            <h2>{nomeEsercizio(esercizioId)}</h2>
            {!haDati ? (
              <p>Nessun dato ancora.</p>
            ) : (
              <table className="tabella-forme">
                <thead>
                  <tr>
                    <th>Modo e tempo</th>
                    <th>Risposte giuste</th>
                  </tr>
                </thead>
                <tbody>
                  {righe
                    .filter((r) => r.cella && r.cella.tentate > 0)
                    .map((r) => (
                      <tr key={`${r.modo}-${r.tempo}`}>
                        <td>
                          {ETICHETTE_MODO[r.modo]} {ETICHETTE_TEMPO[r.tempo].toLowerCase()}
                        </td>
                        <td>
                          {r.cella!.corrette} / {r.cella!.tentate} ({Math.round((r.cella!.corrette / r.cella!.tentate) * 100)}%)
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            )}

            {daRipassare.length > 0 ? (
              <button type="button" className="pulsante-secondario" onClick={() => ripassa(esercizioId)}>
                Ripassa {nomeEsercizio(esercizioId)} ({daRipassare.length})
              </button>
            ) : (
              <p>Nessun errore da ripassare in {nomeEsercizio(esercizioId)}.</p>
            )}
          </section>
        )
      })}

      <div className="pulsanti-riepilogo">
        <button type="button" className="pulsante-secondario" onClick={azzera}>
          Azzera progressi
        </button>
      </div>
    </Layout>
  )
}

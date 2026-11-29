import { useMemo, useState } from 'react'
import { verbi } from '../../modules/verbi/engine/index.ts'
import type { Coniugazione, Diatesi, Modo, Tempo } from '../../modules/verbi/engine/index.ts'
import {
  contaFormeCorrispondenti,
  ORDINE_CONIUGAZIONI,
  raggruppaPerConiugazione,
  selezioneDopoCambioConiugazioni,
  verbiPerConiugazioni,
} from '../../modules/verbi/filtri.ts'
import { Chip } from '../components/Chip.tsx'
import { Layout } from '../Layout.tsx'
import { PRESET, presetCorrisponde, type Preset } from './presets.ts'

const TUTTI_MODI: Modo[] = ['indicativo', 'congiuntivo']
const TUTTA_DIATESI: Diatesi[] = ['attiva', 'passiva']
const TUTTE_CONIUGAZIONI: Coniugazione[] = ORDINE_CONIUGAZIONI
const TUTTI_I_TEMPI: Tempo[] = [
  'presente',
  'imperfetto',
  'futuro',
  'perfetto',
  'piuccheperfetto',
  'futuroAnteriore',
]
const NUMERI_DOMANDE = [10, 20, 30] as const

const TEMPI_PER_MODO: Record<Modo, Tempo[]> = {
  indicativo: ['presente', 'imperfetto', 'futuro', 'perfetto', 'piuccheperfetto', 'futuroAnteriore'],
  congiuntivo: ['presente', 'imperfetto', 'perfetto', 'piuccheperfetto'],
}

const ETICHETTE_MODO: Record<Modo, string> = { indicativo: 'Indicativo', congiuntivo: 'Congiuntivo' }
const ETICHETTE_TEMPO: Record<Tempo, string> = {
  presente: 'Presente',
  imperfetto: 'Imperfetto',
  futuro: 'Futuro',
  perfetto: 'Perfetto',
  piuccheperfetto: 'Piuccheperfetto',
  futuroAnteriore: 'Futuro anteriore',
}
const ETICHETTE_DIATESI: Record<Diatesi, string> = { attiva: 'Attivo', passiva: 'Passivo' }
const ETICHETTE_CONIUGAZIONE: Record<Coniugazione, string> = {
  '1': '1ª',
  '2': '2ª',
  '3': '3ª',
  '3-io': '3ª -io',
  '4': '4ª',
  irregolare: 'Irregolari',
}

function tempiDisponibiliPerModi(modi: readonly Modo[]): Tempo[] {
  return TUTTI_I_TEMPI.filter((tempo) => modi.some((modo) => TEMPI_PER_MODO[modo].includes(tempo)))
}

function conAggiunta<T>(lista: readonly T[], valore: T, presente: boolean): T[] {
  return presente ? [...lista, valore] : lista.filter((v) => v !== valore)
}

interface ImpostazioniProps {
  esercizioNome: string
}

export function Impostazioni({ esercizioNome }: ImpostazioniProps) {
  const [modi, setModi] = useState<Modo[]>(TUTTI_MODI)
  const [tempi, setTempi] = useState<Tempo[]>(TUTTI_I_TEMPI)
  const [diatesi, setDiatesi] = useState<Diatesi[]>(TUTTA_DIATESI)
  const [coniugazioni, setConiugazioni] = useState<Coniugazione[]>(TUTTE_CONIUGAZIONI)
  const [modalitaVerbi, setModalitaVerbi] = useState<'tutti' | 'scegli'>('tutti')
  const [verbiSelezionati, setVerbiSelezionati] = useState<string[]>([])
  const [numeroDomande, setNumeroDomande] = useState<10 | 20 | 30>(10)

  const tempiDisponibili = tempiDisponibiliPerModi(modi)

  function cambiaModi(nuoviModi: Modo[]) {
    // Riattivando un modo si riattivano anche tutti i suoi tempi, non solo
    // quelli rimasti selezionati da prima di averlo tolto.
    const modiAggiunti = nuoviModi.filter((m) => !modi.includes(m))
    const tempiDaRiattivare = modiAggiunti.flatMap((m) => TEMPI_PER_MODO[m])
    setModi(nuoviModi)
    setTempi((prev) => {
      const disponibili = tempiDisponibiliPerModi(nuoviModi)
      const unione = new Set([...prev, ...tempiDaRiattivare])
      return disponibili.filter((t) => unione.has(t))
    })
  }

  function cambiaConiugazioni(nuove: Coniugazione[]) {
    setConiugazioni(nuove)
    setVerbiSelezionati((prev) => selezioneDopoCambioConiugazioni(prev, verbi, nuove))
  }

  function applicaPreset(preset: Preset) {
    cambiaModi(preset.modi)
    setTempi(preset.tempi)
    if (preset.diatesi) setDiatesi(preset.diatesi)
    if (preset.coniugazioni) cambiaConiugazioni(preset.coniugazioni)
    if (preset.tuttiIVerbi) {
      setModalitaVerbi('tutti')
      setVerbiSelezionati([])
    }
  }

  const verbiDellaConiugazioneScelta = useMemo(
    () => verbiPerConiugazioni(verbi, coniugazioni),
    [coniugazioni],
  )

  const gruppiVerbi = useMemo(
    () => raggruppaPerConiugazione(verbiDellaConiugazioneScelta),
    [verbiDellaConiugazioneScelta],
  )

  const presetAttivoId = useMemo(
    () =>
      PRESET.find((preset) =>
        presetCorrisponde(preset, { modi, tempi, diatesi, coniugazioni, modalitaVerbi }),
      )?.id,
    [modi, tempi, diatesi, coniugazioni, modalitaVerbi],
  )

  const verbiEffettivi = useMemo(() => {
    if (modalitaVerbi === 'tutti') return verbiDellaConiugazioneScelta
    const idSelezionati = new Set(verbiSelezionati)
    return verbiDellaConiugazioneScelta.filter((v) => idSelezionati.has(v.id))
  }, [modalitaVerbi, verbiDellaConiugazioneScelta, verbiSelezionati])

  const totaleForme = useMemo(
    () => contaFormeCorrispondenti(verbiEffettivi, { modi, tempi, diatesi }),
    [verbiEffettivi, modi, tempi, diatesi],
  )

  const riepilogo =
    totaleForme === 0
      ? { tipo: 'errore', testo: 'Nessuna forma corrisponde ai filtri scelti. Cambia qualche filtro.' }
      : totaleForme < numeroDomande
        ? {
            tipo: 'avviso',
            testo: `Sono disponibili solo ${totaleForme} forme, meno delle ${numeroDomande} domande richieste. Alcune potrebbero ripetersi.`,
          }
        : { tipo: 'ok', testo: `${totaleForme} forme disponibili: pronto per iniziare.` }

  return (
    <Layout titolo={`${esercizioNome} — Impostazioni`} indietro="#/verbi">
      <div className="impostazioni-corpo">
        <div className="gruppo-filtro">
          <h2>Preset rapidi</h2>
          <div className="preset-righe">
            {PRESET.map((preset) => (
              <button
                key={preset.id}
                type="button"
                className={`preset${preset.id === presetAttivoId ? ' preset-attivo' : ''}`}
                aria-pressed={preset.id === presetAttivoId}
                onClick={() => applicaPreset(preset)}
              >
                {preset.nome}
              </button>
            ))}
          </div>
        </div>

        <div className="gruppo-filtro">
          <h2>Modo</h2>
          <div className="chip-righe">
            {TUTTI_MODI.map((modo) => (
              <Chip
                key={modo}
                selezionato={modi.includes(modo)}
                onClick={() => cambiaModi(conAggiunta(modi, modo, !modi.includes(modo)))}
              >
                {ETICHETTE_MODO[modo]}
              </Chip>
            ))}
          </div>
        </div>

        <div className="gruppo-filtro">
          <h2>Tempi</h2>
          <div className="chip-righe">
            {tempiDisponibili.map((tempo) => (
              <Chip
                key={tempo}
                selezionato={tempi.includes(tempo)}
                onClick={() => setTempi((prev) => conAggiunta(prev, tempo, !prev.includes(tempo)))}
              >
                {ETICHETTE_TEMPO[tempo]}
              </Chip>
            ))}
          </div>
        </div>

        <div className="gruppo-filtro">
          <h2>Diatesi</h2>
          <div className="chip-righe">
            {TUTTA_DIATESI.map((d) => (
              <Chip
                key={d}
                selezionato={diatesi.includes(d)}
                onClick={() => setDiatesi((prev) => conAggiunta(prev, d, !prev.includes(d)))}
              >
                {ETICHETTE_DIATESI[d]}
              </Chip>
            ))}
          </div>
        </div>

        <div className="gruppo-filtro">
          <h2>Coniugazioni</h2>
          <div className="chip-righe">
            {TUTTE_CONIUGAZIONI.map((c) => (
              <Chip
                key={c}
                selezionato={coniugazioni.includes(c)}
                onClick={() => cambiaConiugazioni(conAggiunta(coniugazioni, c, !coniugazioni.includes(c)))}
              >
                {ETICHETTE_CONIUGAZIONE[c]}
              </Chip>
            ))}
          </div>
        </div>

        <div className="gruppo-filtro">
          <h2>Verbi</h2>
          <div className="chip-righe">
            <Chip selezionato={modalitaVerbi === 'tutti'} onClick={() => setModalitaVerbi('tutti')}>
              Tutti i verbi
            </Chip>
            <Chip selezionato={modalitaVerbi === 'scegli'} onClick={() => setModalitaVerbi('scegli')}>
              Scegli verbi
            </Chip>
          </div>
          {modalitaVerbi === 'scegli' &&
            gruppiVerbi.map((gruppo) => (
              <div key={gruppo.coniugazione} className="gruppo-verbi">
                <h3>{ETICHETTE_CONIUGAZIONE[gruppo.coniugazione]}</h3>
                <div className="chip-righe">
                  {gruppo.verbi.map((v) => (
                    <Chip
                      key={v.id}
                      selezionato={verbiSelezionati.includes(v.id)}
                      onClick={() =>
                        setVerbiSelezionati((prev) =>
                          conAggiunta(prev, v.id, !prev.includes(v.id)),
                        )
                      }
                    >
                      {v.id}
                    </Chip>
                  ))}
                </div>
              </div>
            ))}
        </div>

        <div className="gruppo-filtro">
          <h2>Numero di domande</h2>
          <div className="chip-righe">
            {NUMERI_DOMANDE.map((n) => (
              <Chip key={n} selezionato={numeroDomande === n} onClick={() => setNumeroDomande(n)}>
                {n}
              </Chip>
            ))}
          </div>
        </div>
      </div>

      <div className="riepilogo-fisso">
        <section className={`riepilogo riepilogo-${riepilogo.tipo}`} aria-live="polite">
          <p>{riepilogo.testo}</p>
        </section>
      </div>
    </Layout>
  )
}

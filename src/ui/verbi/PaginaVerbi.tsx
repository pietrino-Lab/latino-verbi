import { moduloVerbi } from '../../modules/verbi/index.ts'
import { Card } from '../components/Card.tsx'
import { Layout } from '../Layout.tsx'

export function PaginaVerbi() {
  return (
    <Layout titolo={moduloVerbi.nome} indietro="#/">
      <div className="elenco-card">
        {moduloVerbi.esercizi.map((esercizio) => (
          <Card
            key={esercizio.id}
            titolo={esercizio.nome}
            descrizione={esercizio.descrizione}
            href={esercizio.disponibile ? `#/verbi/${esercizio.id}/impostazioni` : undefined}
            etichetta={esercizio.disponibile ? undefined : 'in arrivo'}
          />
        ))}
        <Card titolo="Progressi" descrizione="Storico, statistiche e ripasso degli errori" href="#/verbi/progressi" />
      </div>
    </Layout>
  )
}

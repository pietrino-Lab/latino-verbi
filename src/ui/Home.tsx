import { moduli } from '../modules/index.ts'
import { Card } from './components/Card.tsx'
import { Layout } from './Layout.tsx'

export function Home() {
  return (
    <Layout titolo="Latino: esercizi sui verbi">
      <div className="elenco-card">
        {moduli.map((modulo) => (
          <Card
            key={modulo.id}
            titolo={modulo.nome}
            descrizione={modulo.descrizione}
            href={`#/${modulo.id}`}
          />
        ))}
        <Card titolo="Sostantivi" etichetta="in arrivo" />
      </div>
    </Layout>
  )
}

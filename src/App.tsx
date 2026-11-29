import { moduloVerbi } from './modules/verbi/index.ts'
import { Home } from './ui/Home.tsx'
import { Impostazioni } from './ui/verbi/Impostazioni.tsx'
import { PaginaVerbi } from './ui/verbi/PaginaVerbi.tsx'
import { Produzione } from './ui/verbi/Produzione.tsx'
import { Progressi } from './ui/verbi/Progressi.tsx'
import { Riconoscimento } from './ui/verbi/Riconoscimento.tsx'
import { useHashRoute } from './ui/useHashRoute.ts'

function App() {
  const percorso = useHashRoute()

  if (percorso[0] === 'verbi') {
    if (percorso.length === 1) {
      return <PaginaVerbi />
    }
    if (percorso[1] === 'progressi') {
      return <Progressi />
    }

    const esercizio = moduloVerbi.esercizi.find((e) => e.id === percorso[1])
    if (esercizio?.disponibile && percorso[2] === 'impostazioni') {
      return <Impostazioni esercizioId={esercizio.id} esercizioNome={esercizio.nome} />
    }
    if (esercizio?.id === 'produzione' && percorso[2] === 'sessione') {
      return <Produzione esercizioId={esercizio.id} esercizioNome={esercizio.nome} />
    }
    if (esercizio?.id === 'riconoscimento' && percorso[2] === 'sessione') {
      return <Riconoscimento esercizioId={esercizio.id} esercizioNome={esercizio.nome} />
    }
  }

  return <Home />
}

export default App

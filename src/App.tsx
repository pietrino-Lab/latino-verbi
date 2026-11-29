import { moduloVerbi } from './modules/verbi/index.ts'
import { Home } from './ui/Home.tsx'
import { Impostazioni } from './ui/verbi/Impostazioni.tsx'
import { PaginaVerbi } from './ui/verbi/PaginaVerbi.tsx'
import { useHashRoute } from './ui/useHashRoute.ts'

function App() {
  const percorso = useHashRoute()

  if (percorso[0] === 'verbi') {
    if (percorso.length === 1) {
      return <PaginaVerbi />
    }

    const esercizio = moduloVerbi.esercizi.find((e) => e.id === percorso[1])
    if (esercizio?.disponibile && percorso[2] === 'impostazioni') {
      return <Impostazioni esercizioNome={esercizio.nome} />
    }
  }

  return <Home />
}

export default App

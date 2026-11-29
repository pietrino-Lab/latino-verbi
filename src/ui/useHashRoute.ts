import { useEffect, useState } from 'react'

function leggiPercorso(): string[] {
  const hash = window.location.hash.replace(/^#\/?/, '')
  return hash.split('/').filter(Boolean)
}

// Hook minimale di routing basato su window.location.hash: niente libreria
// esterna. I pulsanti avanti/indietro del browser funzionano da soli,
// perché ogni cambio di hash aggiunge una voce alla cronologia.
export function useHashRoute(): string[] {
  const [percorso, setPercorso] = useState(leggiPercorso)

  useEffect(() => {
    const aggiorna = () => setPercorso(leggiPercorso())
    window.addEventListener('hashchange', aggiorna)
    return () => window.removeEventListener('hashchange', aggiorna)
  }, [])

  return percorso
}

// Naviga a un percorso impostando l'hash a mano: più affidabile del solo
// href nativo dell'anchor (che in alcuni ambienti di test non scatta).
export function vaiA(destinazione: string) {
  window.location.hash = destinazione
}

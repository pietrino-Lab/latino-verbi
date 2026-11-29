// Involucro generico su localStorage, senza conoscenza del dominio
// dell'app: non deve mai far crashare l'app, anche in modalità privata
// (dove localStorage può lanciare), con la quota piena, o se il JSON salvato
// è corrotto o non ha più la forma attesa (es. dopo una modifica futura dei
// campi salvati da un modulo).

function disponibile(): boolean {
  try {
    const chiaveProva = '__prova__'
    localStorage.setItem(chiaveProva, '1')
    localStorage.removeItem(chiaveProva)
    return true
  } catch {
    return false
  }
}

// eValido valida la forma del dato letto: ogni modulo chiamante decide cosa
// accettare, così un cambiamento futuro dei campi salvati fa tornare null
// (fallback sicuro) invece di restituire un oggetto con la forma sbagliata.
export function leggi<T>(chiave: string, eValido: (v: unknown) => v is T): T | null {
  if (!disponibile()) return null
  try {
    const grezzo = localStorage.getItem(chiave)
    if (grezzo === null) return null
    const valore = JSON.parse(grezzo)
    return eValido(valore) ? valore : null
  } catch {
    return null
  }
}

export function scrivi<T>(chiave: string, valore: T): void {
  if (!disponibile()) return
  try {
    localStorage.setItem(chiave, JSON.stringify(valore))
  } catch {
    // Quota piena o altro errore di scrittura: i dati restano quelli di
    // prima, l'app continua a funzionare senza salvare questa modifica.
  }
}

export function rimuovi(chiave: string): void {
  if (!disponibile()) return
  try {
    localStorage.removeItem(chiave)
  } catch {
    // Vedi scrivi().
  }
}

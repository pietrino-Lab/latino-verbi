// Punto di registrazione del modulo Verbi: id, nome, descrizione ed elenco
// degli esercizi, letti dalla home e dalla pagina Verbi per costruire il menu.
import type { Modulo } from '../../core/index.ts'

export const moduloVerbi: Modulo = {
  id: 'verbi',
  nome: 'Verbi',
  descrizione: 'Esercitati sulla coniugazione dei verbi latini',
  esercizi: [
    {
      id: 'produzione',
      nome: 'Produzione',
      descrizione: 'Scrivi la forma richiesta di un verbo',
      disponibile: true,
    },
    {
      id: 'riconoscimento',
      nome: 'Riconoscimento',
      descrizione: 'Analizza una forma data',
      disponibile: true,
    },
    {
      id: 'traduzione',
      nome: 'Traduzione',
      descrizione: 'Traduci la forma in italiano',
      disponibile: false,
    },
  ],
}

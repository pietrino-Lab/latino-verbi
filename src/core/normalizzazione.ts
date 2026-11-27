// Normalizza una risposta scritta dall'utente prima del confronto: minuscole,
// via macron/accenti, spazi multipli ridotti a uno, spazi iniziali/finali tolti.
// Non equipara u/v o i/j (regola di CLAUDE.md): quelle lettere restano intatte.
export function normalizza(testo: string): string {
  return testo
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .trim()
    .replace(/\s+/g, ' ')
}

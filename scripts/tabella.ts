// Scrive tabelle/<verbo>.md con tutte le forme generate per un verbo, per il
// controllo a campione di Pietro. Uso: node scripts/tabella.ts <verbo>
import { mkdirSync, writeFileSync } from 'node:fs'
import { generaVerbo, verbi } from '../src/modules/verbi/engine/index.ts'
import type { Diatesi, Forma, Modo, Tempo } from '../src/modules/verbi/engine/tipi.ts'

const id = process.argv[2]
if (!id) {
  console.error('Uso: node scripts/tabella.ts <verbo>')
  process.exit(1)
}

const verbo = verbi.find((v) => v.id === id)
if (!verbo) {
  console.error(`Verbo "${id}" non trovato in data/verbi.json`)
  process.exit(1)
}

const forme = generaVerbo(verbo)

const NOMI_TEMPO: Record<Tempo, string> = {
  presente: 'Presente',
  imperfetto: 'Imperfetto',
  futuro: 'Futuro semplice',
  perfetto: 'Perfetto',
  piuccheperfetto: 'Piuccheperfetto',
  futuroAnteriore: 'Futuro anteriore',
}
const ORDINE_TEMPO: Tempo[] = ['presente', 'imperfetto', 'futuro', 'perfetto', 'piuccheperfetto', 'futuroAnteriore']
const NOMI_PERSONA = ['1a sing.', '2a sing.', '3a sing.', '1a plur.', '2a plur.', '3a plur.']

function ordinePersona(f: Forma): number {
  const num = f.analisi.numero === 'singolare' ? 0 : 3
  return num + (Number(f.analisi.persona) - 1)
}

function tabellaMarkdown(formeTempo: Forma[]): string {
  const ordinate = [...formeTempo].sort((a, b) => ordinePersona(a) - ordinePersona(b))
  const righe = ordinate.map((f) => {
    const varianti = f.accettate.filter((v) => v !== f.standard)
    const extra = varianti.length > 0 ? ` (${varianti.join(', ')})` : ''
    return `| ${NOMI_PERSONA[ordinePersona(f)]} | ${f.standard}${extra} |`
  })
  return ['| Persona | Forma |', '| --- | --- |', ...righe].join('\n')
}

function sezione(modo: Modo, diatesi: Diatesi): string {
  const titolo = `${modo === 'indicativo' ? 'Indicativo' : 'Congiuntivo'} ${diatesi === 'attiva' ? 'attivo' : 'passivo'}`
  const tempi = ORDINE_TEMPO.filter((tempo) =>
    forme.some((f) => f.analisi.modo === modo && f.analisi.diatesi === diatesi && f.analisi.tempo === tempo),
  )
  if (tempi.length === 0) return ''
  const blocchi = tempi.map((tempo) => {
    const formeTempo = forme.filter((f) => f.analisi.modo === modo && f.analisi.diatesi === diatesi && f.analisi.tempo === tempo)
    return `### ${NOMI_TEMPO[tempo]}\n\n${tabellaMarkdown(formeTempo)}`
  })
  return `## ${titolo}\n\n${blocchi.join('\n\n')}`
}

const sezioni = [
  sezione('indicativo', 'attiva'),
  sezione('congiuntivo', 'attiva'),
  sezione('indicativo', 'passiva'),
  sezione('congiuntivo', 'passiva'),
].filter(Boolean)

const contenuto = `# ${verbo.id} (${verbo.significato})\n\nParadigma: ${verbo.paradigma.filter(Boolean).join(', ')}\nConiugazione: ${verbo.coniugazione}\n\n${sezioni.join('\n\n')}\n`

mkdirSync('tabelle', { recursive: true })
writeFileSync(`tabelle/${verbo.id}.md`, contenuto, 'utf-8')
console.log(`Scritto tabelle/${verbo.id}.md`)

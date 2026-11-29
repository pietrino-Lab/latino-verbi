// Tabelle esplicite per i verbi irregolari ammessi da CLAUDE.md: sum (e i
// composti absum, prosum), possum, eo, fero, volo, nolo, e il passivo di
// facio (fio, solo sistema del presente: il perfetto passivo di facio è
// regolare - "factus sum" - e viene generato da regolari.ts).
//
// Le forme vengono dalle tabelle di coniugazione di en.wiktionary.org
// (consultate il 2026-11-27), senza macron. Dove Wiktionary elenca più
// varianti per una cella (arcaiche, poetiche...) si usa solo la forma
// principale: le uniche varianti accettate sono quelle previste da
// CLAUDE.md (vedi costruttori.ts) e quelle elencate in data/verbi.json.
import { costruisciPerifrastico, costruisciTempo, costruisciTempoMultiStem } from './costruttori.ts'
import type { Forma, Modo, Tempo } from './tipi.ts'

// Riusate anche da regolari.ts per costruire il passivo perifrastico di
// qualsiasi altro verbo (es. "amatus sum").
export const SUM = {
  indicativoPresente: ['sum', 'es', 'est', 'sumus', 'estis', 'sunt'],
  indicativoImperfetto: ['eram', 'eras', 'erat', 'eramus', 'eratis', 'erant'],
  indicativoFuturo: ['ero', 'eris', 'erit', 'erimus', 'eritis', 'erunt'],
  indicativoPerfetto: ['fui', 'fuisti', 'fuit', 'fuimus', 'fuistis', 'fuerunt'],
  indicativoPiuccheperfetto: ['fueram', 'fueras', 'fuerat', 'fueramus', 'fueratis', 'fuerant'],
  indicativoFuturoAnteriore: ['fuero', 'fueris', 'fuerit', 'fuerimus', 'fueritis', 'fuerint'],
  congiuntivoPresente: ['sim', 'sis', 'sit', 'simus', 'sitis', 'sint'],
  congiuntivoImperfetto: ['essem', 'esses', 'esset', 'essemus', 'essetis', 'essent'],
  congiuntivoPerfetto: ['fuerim', 'fueris', 'fuerit', 'fuerimus', 'fueritis', 'fuerint'],
  congiuntivoPiuccheperfetto: ['fuissem', 'fuisses', 'fuisset', 'fuissemus', 'fuissetis', 'fuissent'],
}

// Le 10 combinazioni di modo/tempo (tutte attive) condivise da sum e
// composti, possum, eo, volo, nolo, e dalla parte attiva di fero.
const COMBINAZIONI: readonly [Modo, Tempo][] = [
  ['indicativo', 'presente'],
  ['indicativo', 'imperfetto'],
  ['indicativo', 'futuro'],
  ['indicativo', 'perfetto'],
  ['indicativo', 'piuccheperfetto'],
  ['indicativo', 'futuroAnteriore'],
  ['congiuntivo', 'presente'],
  ['congiuntivo', 'imperfetto'],
  ['congiuntivo', 'perfetto'],
  ['congiuntivo', 'piuccheperfetto'],
]

function tabellaAttiva(verboId: string, forme: readonly (readonly string[])[]): Forma[] {
  return COMBINAZIONI.flatMap(([modo, tempo], i) => costruisciTempo(verboId, modo, tempo, 'attiva', forme[i]))
}

// Le 5 combinazioni del sistema del presente passivo (le altre 5, del
// sistema del perfetto, sono sempre perifrastiche: vedi costruisciPerifrastico).
const COMBINAZIONI_PRESENTE_PASSIVO: readonly [Modo, Tempo][] = [
  ['indicativo', 'presente'],
  ['indicativo', 'imperfetto'],
  ['indicativo', 'futuro'],
  ['congiuntivo', 'presente'],
  ['congiuntivo', 'imperfetto'],
]

function tabellaPassivaPresente(verboId: string, forme: readonly (readonly string[])[]): Forma[] {
  return COMBINAZIONI_PRESENTE_PASSIVO.flatMap(([modo, tempo], i) =>
    costruisciTempo(verboId, modo, tempo, 'passiva', forme[i]),
  )
}

function formeSumComposto(verboId: string, forme: readonly (readonly string[])[]): Forma[] {
  return tabellaAttiva(verboId, forme)
}

export function formeSum(verboId: string): Forma[] {
  return tabellaAttiva(verboId, [
    SUM.indicativoPresente,
    SUM.indicativoImperfetto,
    SUM.indicativoFuturo,
    SUM.indicativoPerfetto,
    SUM.indicativoPiuccheperfetto,
    SUM.indicativoFuturoAnteriore,
    SUM.congiuntivoPresente,
    SUM.congiuntivoImperfetto,
    SUM.congiuntivoPerfetto,
    SUM.congiuntivoPiuccheperfetto,
  ])
}

export function formeAbsum(verboId: string): Forma[] {
  return formeSumComposto(verboId, [
    ['absum', 'abes', 'abest', 'absumus', 'abestis', 'absunt'],
    ['aberam', 'aberas', 'aberat', 'aberamus', 'aberatis', 'aberant'],
    ['abero', 'aberis', 'aberit', 'aberimus', 'aberitis', 'aberunt'],
    ['afui', 'afuisti', 'afuit', 'afuimus', 'afuistis', 'afuerunt'],
    ['afueram', 'afueras', 'afuerat', 'afueramus', 'afueratis', 'afuerant'],
    ['afuero', 'afueris', 'afuerit', 'afuerimus', 'afueritis', 'afuerint'],
    ['absim', 'absis', 'absit', 'absimus', 'absitis', 'absint'],
    ['abessem', 'abesses', 'abesset', 'abessemus', 'abessetis', 'abessent'],
    ['afuerim', 'afueris', 'afuerit', 'afuerimus', 'afueritis', 'afuerint'],
    ['afuissem', 'afuisses', 'afuisset', 'afuissemus', 'afuissetis', 'afuissent'],
  ])
}

export function formeProsum(verboId: string): Forma[] {
  return formeSumComposto(verboId, [
    ['prosum', 'prodes', 'prodest', 'prosumus', 'prodestis', 'prosunt'],
    ['proderam', 'proderas', 'proderat', 'proderamus', 'proderatis', 'proderant'],
    ['prodero', 'proderis', 'proderit', 'proderimus', 'proderitis', 'proderunt'],
    ['profui', 'profuisti', 'profuit', 'profuimus', 'profuistis', 'profuerunt'],
    ['profueram', 'profueras', 'profuerat', 'profueramus', 'profueratis', 'profuerant'],
    ['profuero', 'profueris', 'profuerit', 'profuerimus', 'profueritis', 'profuerint'],
    ['prosim', 'prosis', 'prosit', 'prosimus', 'prositis', 'prosint'],
    ['prodessem', 'prodesses', 'prodesset', 'prodessemus', 'prodessetis', 'prodessent'],
    ['profuerim', 'profueris', 'profuerit', 'profuerimus', 'profueritis', 'profuerint'],
    ['profuissem', 'profuisses', 'profuisset', 'profuissemus', 'profuissetis', 'profuissent'],
  ])
}

export function formePossum(verboId: string): Forma[] {
  return tabellaAttiva(verboId, [
    ['possum', 'potes', 'potest', 'possumus', 'potestis', 'possunt'],
    ['poteram', 'poteras', 'poterat', 'poteramus', 'poteratis', 'poterant'],
    ['potero', 'poteris', 'poterit', 'poterimus', 'poteritis', 'poterunt'],
    ['potui', 'potuisti', 'potuit', 'potuimus', 'potuistis', 'potuerunt'],
    ['potueram', 'potueras', 'potuerat', 'potueramus', 'potueratis', 'potuerant'],
    ['potuero', 'potueris', 'potuerit', 'potuerimus', 'potueritis', 'potuerint'],
    ['possim', 'possis', 'possit', 'possimus', 'possitis', 'possint'],
    ['possem', 'posses', 'posset', 'possemus', 'possetis', 'possent'],
    ['potuerim', 'potueris', 'potuerit', 'potuerimus', 'potueritis', 'potuerint'],
    ['potuissem', 'potuisses', 'potuisset', 'potuissemus', 'potuissetis', 'potuissent'],
  ])
}

export function formeVolo(verboId: string): Forma[] {
  return tabellaAttiva(verboId, [
    ['volo', 'vis', 'vult', 'volumus', 'vultis', 'volunt'],
    ['volebam', 'volebas', 'volebat', 'volebamus', 'volebatis', 'volebant'],
    ['volam', 'voles', 'volet', 'volemus', 'voletis', 'volent'],
    ['volui', 'voluisti', 'voluit', 'voluimus', 'voluistis', 'voluerunt'],
    ['volueram', 'volueras', 'voluerat', 'volueramus', 'volueratis', 'voluerant'],
    ['voluero', 'volueris', 'voluerit', 'voluerimus', 'volueritis', 'voluerint'],
    ['velim', 'velis', 'velit', 'velimus', 'velitis', 'velint'],
    ['vellem', 'velles', 'vellet', 'vellemus', 'velletis', 'vellent'],
    ['voluerim', 'volueris', 'voluerit', 'voluerimus', 'volueritis', 'voluerint'],
    ['voluissem', 'voluisses', 'voluisset', 'voluissemus', 'voluissetis', 'voluissent'],
  ])
}

export function formeNolo(verboId: string): Forma[] {
  return tabellaAttiva(verboId, [
    ['nolo', 'non vis', 'non vult', 'nolumus', 'non vultis', 'nolunt'],
    ['nolebam', 'nolebas', 'nolebat', 'nolebamus', 'nolebatis', 'nolebant'],
    ['nolam', 'noles', 'nolet', 'nolemus', 'noletis', 'nolent'],
    ['nolui', 'noluisti', 'noluit', 'noluimus', 'noluistis', 'noluerunt'],
    ['nolueram', 'nolueras', 'noluerat', 'nolueramus', 'nolueratis', 'noluerant'],
    ['noluero', 'nolueris', 'noluerit', 'noluerimus', 'nolueritis', 'noluerint'],
    ['nolim', 'nolis', 'nolit', 'nolimus', 'nolitis', 'nolint'],
    ['nollem', 'nolles', 'nollet', 'nollemus', 'nolletis', 'nollent'],
    ['noluerim', 'nolueris', 'noluerit', 'noluerimus', 'nolueritis', 'noluerint'],
    ['noluissem', 'noluisses', 'noluisset', 'noluissemus', 'noluissetis', 'noluissent'],
  ])
}

// eo: il perfetto ha due temi ("i-" e la variante "iv-" di data/verbi.json),
// presenti in ogni tempo del sistema del perfetto.
export function formeEo(verboId: string): Forma[] {
  const id = verboId
  const forme: Forma[] = [
    ...costruisciTempo(id, 'indicativo', 'presente', 'attiva', ['eo', 'is', 'it', 'imus', 'itis', 'eunt']),
    ...costruisciTempo(id, 'indicativo', 'imperfetto', 'attiva', ['ibam', 'ibas', 'ibat', 'ibamus', 'ibatis', 'ibant']),
    ...costruisciTempo(id, 'indicativo', 'futuro', 'attiva', ['ibo', 'ibis', 'ibit', 'ibimus', 'ibitis', 'ibunt']),
    ...costruisciTempo(id, 'congiuntivo', 'presente', 'attiva', ['eam', 'eas', 'eat', 'eamus', 'eatis', 'eant']),
    ...costruisciTempo(id, 'congiuntivo', 'imperfetto', 'attiva', ['irem', 'ires', 'iret', 'iremus', 'iretis', 'irent']),
  ]
  // Perfetto: la 2a sing. e la 2a plur. ("isti", "istis") hanno sia la forma
  // contratta con una sola "i" sia quella piena con due ("iisti", "iistis");
  // le altre persone non hanno questa doppia grafia (si scontrerebbero con
  // le forme del presente "it"/"imus").
  forme.push(
    ...costruisciTempoMultiStem(id, 'indicativo', 'perfetto', 'attiva', [
      ['ii', 'isti', 'iit', 'iimus', 'istis', 'ierunt'],
      ['ii', 'iisti', 'iit', 'iimus', 'iistis', 'ierunt'],
      ['ivi', 'ivisti', 'ivit', 'ivimus', 'ivistis', 'iverunt'],
    ]),
  )
  const perfettoSistemaAltriTempi: [Tempo, readonly string[], readonly string[]][] = [
    [
      'piuccheperfetto',
      ['ieram', 'ieras', 'ierat', 'ieramus', 'ieratis', 'ierant'],
      ['iveram', 'iveras', 'iverat', 'iveramus', 'iveratis', 'iverant'],
    ],
    [
      'futuroAnteriore',
      ['iero', 'ieris', 'ierit', 'ierimus', 'ieritis', 'ierint'],
      ['ivero', 'iveris', 'iverit', 'iverimus', 'iveritis', 'iverint'],
    ],
  ]
  for (const [tempo, i, ivi] of perfettoSistemaAltriTempi) {
    forme.push(...costruisciTempoMultiStem(id, 'indicativo', tempo, 'attiva', [i, ivi]))
  }
  forme.push(
    ...costruisciTempoMultiStem(id, 'congiuntivo', 'perfetto', 'attiva', [
      ['ierim', 'ieris', 'ierit', 'ierimus', 'ieritis', 'ierint'],
      ['iverim', 'iveris', 'iverit', 'iverimus', 'iveritis', 'iverint'],
    ]),
  )
  // Piuccheperfetto congiuntivo: qui la desinenza stessa inizia per "i"
  // ("issem..."), quindi la doppia "i" (e la sua contrazione) riguarda
  // tutte le 6 persone, non solo la 2a.
  forme.push(
    ...costruisciTempoMultiStem(id, 'congiuntivo', 'piuccheperfetto', 'attiva', [
      ['issem', 'isses', 'isset', 'issemus', 'issetis', 'issent'],
      ['iissem', 'iisses', 'iisset', 'iissemus', 'iissetis', 'iissent'],
      ['ivissem', 'ivisses', 'ivisset', 'ivissemus', 'ivissetis', 'ivissent'],
    ]),
  )
  return forme
}

// fero: perfetto "tuli" regolare, ma presente attivo e presente passivo
// (2a/3a persona) irregolari; il resto del sistema del presente passivo è
// regolare sul tema "fer", e il perfetto passivo è perifrastico regolare.
export function formeFero(verboId: string): Forma[] {
  const id = verboId
  const forme = tabellaAttiva(id, [
    ['fero', 'fers', 'fert', 'ferimus', 'fertis', 'ferunt'],
    ['ferebam', 'ferebas', 'ferebat', 'ferebamus', 'ferebatis', 'ferebant'],
    ['feram', 'feres', 'feret', 'feremus', 'feretis', 'ferent'],
    ['tuli', 'tulisti', 'tulit', 'tulimus', 'tulistis', 'tulerunt'],
    ['tuleram', 'tuleras', 'tulerat', 'tuleramus', 'tuleratis', 'tulerant'],
    ['tulero', 'tuleris', 'tulerit', 'tulerimus', 'tuleritis', 'tulerint'],
    ['feram', 'feras', 'ferat', 'feramus', 'feratis', 'ferant'],
    ['ferrem', 'ferres', 'ferret', 'ferremus', 'ferretis', 'ferrent'],
    ['tulerim', 'tuleris', 'tulerit', 'tulerimus', 'tuleritis', 'tulerint'],
    ['tulissem', 'tulisses', 'tulisset', 'tulissemus', 'tulissetis', 'tulissent'],
  ])
  forme.push(
    ...tabellaPassivaPresente(id, [
      ['feror', 'ferris', 'fertur', 'ferimur', 'ferimini', 'feruntur'],
      ['ferebar', 'ferebaris', 'ferebatur', 'ferebamur', 'ferebamini', 'ferebantur'],
      ['ferar', 'fereris', 'feretur', 'feremur', 'feremini', 'ferentur'],
      ['ferar', 'feraris', 'feratur', 'feramur', 'feramini', 'ferantur'],
      ['ferrer', 'ferreris', 'ferretur', 'ferremur', 'ferremini', 'ferrentur'],
    ]),
  )
  const temaSupino = 'lat' // supino "latum"
  const perifrastici: [Modo, Tempo, readonly string[]][] = [
    ['indicativo', 'perfetto', SUM.indicativoPresente],
    ['indicativo', 'piuccheperfetto', SUM.indicativoImperfetto],
    ['indicativo', 'futuroAnteriore', SUM.indicativoFuturo],
    ['congiuntivo', 'perfetto', SUM.congiuntivoPresente],
    ['congiuntivo', 'piuccheperfetto', SUM.congiuntivoImperfetto],
  ]
  for (const [modo, tempo, formeSum] of perifrastici) {
    forme.push(...costruisciPerifrastico(id, modo, tempo, temaSupino, formeSum))
  }
  return forme
}

// Passivo irregolare di facio (sistema del presente: fio, fis, fit...).
// Il perfetto passivo di facio ("factus sum") è regolare e viene generato
// da regolari.ts: non va duplicato qui.
export function formeFioPassivo(verboId: string): Forma[] {
  return tabellaPassivaPresente(verboId, [
    ['fio', 'fis', 'fit', 'fimus', 'fitis', 'fiunt'],
    ['fiebam', 'fiebas', 'fiebat', 'fiebamus', 'fiebatis', 'fiebant'],
    ['fiam', 'fies', 'fiet', 'fiemus', 'fietis', 'fient'],
    ['fiam', 'fias', 'fiat', 'fiamus', 'fiatis', 'fiant'],
    ['fierem', 'fieres', 'fieret', 'fieremus', 'fieretis', 'fierent'],
  ])
}

export function generaFormeIrregolari(verboId: string): Forma[] {
  switch (verboId) {
    case 'sum':
      return formeSum(verboId)
    case 'absum':
      return formeAbsum(verboId)
    case 'prosum':
      return formeProsum(verboId)
    case 'possum':
      return formePossum(verboId)
    case 'eo':
      return formeEo(verboId)
    case 'fero':
      return formeFero(verboId)
    case 'volo':
      return formeVolo(verboId)
    case 'nolo':
      return formeNolo(verboId)
    default:
      throw new Error(`Nessuna tabella irregolare per "${verboId}"`)
  }
}


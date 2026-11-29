// Generatore delle forme per le coniugazioni 1, 2, 3, 3-io, 4.
//
// Tutte le desinenze sono applicate a due soli "temi" ricavati dal paradigma
// (non indovinati dalla grafia):
// - temaPresente: 2a sing. presente meno la desinenza personale
//   (conj. 1/2/4: meno "s"; conj. 3/3-io: meno "is", perché lì la "i" fa
//   parte della desinenza, non del tema)
// - temaPerfetto: 1a sing. perfetto meno "i"
//
// Il sistema del perfetto (attivo) e il congiuntivo imperfetto sono identici
// in ogni coniugazione (desinenze universali sul temaPerfetto o
// sull'infinito), quindi non hanno una tabella per coniugazione.
import { costruisciPerifrastico, costruisciTempo, costruisciTempoMultiStem } from './costruttori.ts'
import { SUM } from './irregolari.ts'
import type { Coniugazione, Forma, Modo, Tempo, VerboDati } from './tipi.ts'

type Suffissi6 = readonly [string, string, string, string, string, string]

interface TabellaConiugazione {
  presente: Suffissi6 // indice 0 inutilizzato: la 1a sing. viene dal paradigma
  imperfetto: Suffissi6
  futuro: Suffissi6
  congPresente: Suffissi6
  presentePassivo: Suffissi6
  imperfettoPassivo: Suffissi6
  futuroPassivo: Suffissi6
  congPresentePassivo: Suffissi6
}

const TABELLE: Record<Exclude<Coniugazione, 'irregolare'>, TabellaConiugazione> = {
  '1': {
    presente: ['', 's', 't', 'mus', 'tis', 'nt'],
    imperfetto: ['bam', 'bas', 'bat', 'bamus', 'batis', 'bant'],
    futuro: ['bo', 'bis', 'bit', 'bimus', 'bitis', 'bunt'],
    congPresente: ['em', 'es', 'et', 'emus', 'etis', 'ent'],
    presentePassivo: ['or', 'ris', 'tur', 'mur', 'mini', 'ntur'],
    imperfettoPassivo: ['bar', 'baris', 'batur', 'bamur', 'bamini', 'bantur'],
    futuroPassivo: ['bor', 'beris', 'bitur', 'bimur', 'bimini', 'buntur'],
    congPresentePassivo: ['er', 'eris', 'etur', 'emur', 'emini', 'entur'],
  },
  '2': {
    presente: ['', 's', 't', 'mus', 'tis', 'nt'],
    imperfetto: ['bam', 'bas', 'bat', 'bamus', 'batis', 'bant'],
    futuro: ['bo', 'bis', 'bit', 'bimus', 'bitis', 'bunt'],
    congPresente: ['am', 'as', 'at', 'amus', 'atis', 'ant'],
    presentePassivo: ['or', 'ris', 'tur', 'mur', 'mini', 'ntur'],
    imperfettoPassivo: ['bar', 'baris', 'batur', 'bamur', 'bamini', 'bantur'],
    futuroPassivo: ['bor', 'beris', 'bitur', 'bimur', 'bimini', 'buntur'],
    congPresentePassivo: ['ar', 'aris', 'atur', 'amur', 'amini', 'antur'],
  },
  '3': {
    presente: ['', 'is', 'it', 'imus', 'itis', 'unt'],
    imperfetto: ['ebam', 'ebas', 'ebat', 'ebamus', 'ebatis', 'ebant'],
    futuro: ['am', 'es', 'et', 'emus', 'etis', 'ent'],
    congPresente: ['am', 'as', 'at', 'amus', 'atis', 'ant'],
    presentePassivo: ['or', 'eris', 'itur', 'imur', 'imini', 'untur'],
    imperfettoPassivo: ['ebar', 'ebaris', 'ebatur', 'ebamur', 'ebamini', 'ebantur'],
    futuroPassivo: ['ar', 'eris', 'etur', 'emur', 'emini', 'entur'],
    congPresentePassivo: ['ar', 'aris', 'atur', 'amur', 'amini', 'antur'],
  },
  '3-io': {
    presente: ['', 'is', 'it', 'imus', 'itis', 'iunt'],
    imperfetto: ['iebam', 'iebas', 'iebat', 'iebamus', 'iebatis', 'iebant'],
    futuro: ['iam', 'ies', 'iet', 'iemus', 'ietis', 'ient'],
    congPresente: ['iam', 'ias', 'iat', 'iamus', 'iatis', 'iant'],
    presentePassivo: ['ior', 'eris', 'itur', 'imur', 'imini', 'iuntur'],
    imperfettoPassivo: ['iebar', 'iebaris', 'iebatur', 'iebamur', 'iebamini', 'iebantur'],
    futuroPassivo: ['iar', 'ieris', 'ietur', 'iemur', 'iemini', 'ientur'],
    congPresentePassivo: ['iar', 'iaris', 'iatur', 'iamur', 'iamini', 'iantur'],
  },
  '4': {
    presente: ['', 's', 't', 'mus', 'tis', 'unt'],
    imperfetto: ['ebam', 'ebas', 'ebat', 'ebamus', 'ebatis', 'ebant'],
    futuro: ['am', 'es', 'et', 'emus', 'etis', 'ent'],
    congPresente: ['am', 'as', 'at', 'amus', 'atis', 'ant'],
    presentePassivo: ['or', 'ris', 'tur', 'mur', 'mini', 'untur'],
    imperfettoPassivo: ['ebar', 'ebaris', 'ebatur', 'ebamur', 'ebamini', 'ebantur'],
    futuroPassivo: ['ar', 'eris', 'etur', 'emur', 'emini', 'entur'],
    congPresentePassivo: ['ar', 'aris', 'atur', 'amur', 'amini', 'antur'],
  },
}

// Desinenze del sistema del perfetto attivo: identiche in ogni coniugazione.
const CONG_IMPERFETTO_ATTIVO = ['m', 's', 't', 'mus', 'tis', 'nt'] as const
const CONG_IMPERFETTO_PASSIVO = ['r', 'ris', 'tur', 'mur', 'mini', 'ntur'] as const
const PERFETTO_ATTIVO = ['i', 'isti', 'it', 'imus', 'istis', 'erunt'] as const
const PIUCCHEPERFETTO_ATTIVO = ['eram', 'eras', 'erat', 'eramus', 'eratis', 'erant'] as const
const FUTURO_ANTERIORE_ATTIVO = ['ero', 'eris', 'erit', 'erimus', 'eritis', 'erint'] as const
const CONG_PERFETTO_ATTIVO = ['erim', 'eris', 'erit', 'erimus', 'eritis', 'erint'] as const
const CONG_PIUCCHEPERFETTO_ATTIVO = ['issem', 'isses', 'isset', 'issemus', 'issetis', 'issent'] as const

function applica(tema: string, suffissi: Suffissi6): [string, string, string, string, string, string] {
  return suffissi.map((s) => tema + s) as [string, string, string, string, string, string]
}

// Quando un tema del perfetto finisce in "i" (succede solo con le varianti
// sincopate in "-ii" di data/verbi.json, es. "petii", "quaesii"), le
// desinenze che iniziano anch'esse per "i" producono due "i" di fila
// (petiisti). Wiktionary attesta sia questa forma piena sia quella
// ulteriormente contratta con una sola "i" (petisti): qui gli indici
// (0=1a sing. ... 5=3a plur.) dove succede per ciascuna tabella di
// desinenze del perfetto.
const INDICI_CONTRAIBILI_PERFETTO = [1, 4] // isti (2a sing.), istis (2a plur.)
const INDICI_CONTRAIBILI_CONG_PIUCCHEPERFETTO = [0, 1, 2, 3, 4, 5] // issem, isses, isset, issemus, issetis, issent

// Applica le desinenze a un tema; se il tema finisce in "i", aggiunge come
// variante anche la forma ulteriormente contratta nelle posizioni indicate.
function applicaConContrazione(
  tema: string,
  suffissi: Suffissi6,
  indiciContraibili: readonly number[],
): [string, string, string, string, string, string][] {
  const piena = applica(tema, suffissi)
  if (!tema.endsWith('i')) return [piena]
  const contratta = piena.map((forma, i) => (indiciContraibili.includes(i) ? tema.slice(0, -1) + suffissi[i] : forma))
  return [piena, contratta as [string, string, string, string, string, string]]
}

export function generaFormeRegolari(verbo: VerboDati): Forma[] {
  const [presSg1, presSg2, perfSg1, supino, infinito] = verbo.paradigma
  const conj = verbo.coniugazione as Exclude<Coniugazione, 'irregolare'>
  const t = TABELLE[conj]

  const temaPresente = conj === '3' || conj === '3-io' ? presSg2.slice(0, -2) : presSg2.slice(0, -1)
  const temaPerfetto = perfSg1.slice(0, -1)
  const temaCongPresente = conj === '1' ? temaPresente.slice(0, -1) : temaPresente

  const presente = applica(temaPresente, t.presente)
  presente[0] = presSg1
  const imperfetto = applica(temaPresente, t.imperfetto)
  const futuro = applica(temaPresente, t.futuro)
  const congPresente = applica(temaCongPresente, t.congPresente)
  const congImperfetto = applica(infinito, CONG_IMPERFETTO_ATTIVO)

  const temiPerfetto = [temaPerfetto, ...(verbo.varianti?.perfetto?.map((v) => v.slice(0, -1)) ?? [])]
  const perfettoAttivo = temiPerfetto.flatMap((tema) => applicaConContrazione(tema, PERFETTO_ATTIVO, INDICI_CONTRAIBILI_PERFETTO))
  const piuccheperfettoAttivo = temiPerfetto.map((tema) => applica(tema, PIUCCHEPERFETTO_ATTIVO))
  const futuroAnterioreAttivo = temiPerfetto.map((tema) => applica(tema, FUTURO_ANTERIORE_ATTIVO))
  const congPerfettoAttivo = temiPerfetto.map((tema) => applica(tema, CONG_PERFETTO_ATTIVO))
  const congPiuccheperfettoAttivo = temiPerfetto.flatMap((tema) =>
    applicaConContrazione(tema, CONG_PIUCCHEPERFETTO_ATTIVO, INDICI_CONTRAIBILI_CONG_PIUCCHEPERFETTO),
  )

  const id = verbo.id
  const forme: Forma[] = [
    ...costruisciTempo(id, 'indicativo', 'presente', 'attiva', presente),
    ...costruisciTempo(id, 'indicativo', 'imperfetto', 'attiva', imperfetto),
    ...costruisciTempo(id, 'indicativo', 'futuro', 'attiva', futuro),
    ...costruisciTempo(id, 'congiuntivo', 'presente', 'attiva', congPresente),
    ...costruisciTempo(id, 'congiuntivo', 'imperfetto', 'attiva', congImperfetto),
    ...costruisciTempoMultiStem(id, 'indicativo', 'perfetto', 'attiva', perfettoAttivo),
    ...costruisciTempoMultiStem(id, 'indicativo', 'piuccheperfetto', 'attiva', piuccheperfettoAttivo),
    ...costruisciTempoMultiStem(id, 'indicativo', 'futuroAnteriore', 'attiva', futuroAnterioreAttivo),
    ...costruisciTempoMultiStem(id, 'congiuntivo', 'perfetto', 'attiva', congPerfettoAttivo),
    ...costruisciTempoMultiStem(id, 'congiuntivo', 'piuccheperfetto', 'attiva', congPiuccheperfettoAttivo),
  ]

  if (verbo.passivo) {
    const presentePassivo = applica(temaPresente, t.presentePassivo)
    // contrazione "a" + "o" -> "o" (amo, amor): solo la 1a coniugazione.
    if (conj === '1') presentePassivo[0] = temaCongPresente + 'or'
    const imperfettoPassivo = applica(temaPresente, t.imperfettoPassivo)
    const futuroPassivo = applica(temaPresente, t.futuroPassivo)
    const congPresentePassivo = applica(temaCongPresente, t.congPresentePassivo)
    const congImperfettoPassivo = applica(infinito, CONG_IMPERFETTO_PASSIVO)

    forme.push(
      ...costruisciTempo(id, 'indicativo', 'presente', 'passiva', presentePassivo),
      ...costruisciTempo(id, 'indicativo', 'imperfetto', 'passiva', imperfettoPassivo),
      ...costruisciTempo(id, 'indicativo', 'futuro', 'passiva', futuroPassivo),
      ...costruisciTempo(id, 'congiuntivo', 'presente', 'passiva', congPresentePassivo),
      ...costruisciTempo(id, 'congiuntivo', 'imperfetto', 'passiva', congImperfettoPassivo),
    )

    if (supino) {
      const temaSupino = supino.slice(0, -2)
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
    }
  }

  return forme
}

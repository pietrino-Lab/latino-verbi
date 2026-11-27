import { describe, expect, it } from 'vitest'
import { verbi } from './datiVerbi.ts'
import { validaTuttiIVerbi, validaVerbo } from './validazione.ts'
import type { VerboDati } from './tipi.ts'

function base(mod: Partial<VerboDati>): VerboDati {
  return {
    id: 'proveX',
    paradigma: ['amo', 'amas', 'amavi', 'amatum', 'amare'],
    coniugazione: '1',
    significato: 'prova',
    passivo: true,
    ...mod,
  }
}

describe('validaVerbo', () => {
  it('non segnala problemi per un verbo corretto', () => {
    expect(validaVerbo(base({}))).toEqual([])
  })

  it('segnala coniugazione "1" con infinito che non finisce in -are', () => {
    const problemi = validaVerbo(base({ paradigma: ['rego', 'regis', 'rexi', 'rectum', 'regere'] }))
    expect(problemi.length).toBeGreaterThan(0)
  })

  it('segnala coniugazione "3" quando la 1a sing. finisce in -io (dovrebbe essere 3-io)', () => {
    const problemi = validaVerbo(
      base({ coniugazione: '3', paradigma: ['capio', 'capis', 'cepi', 'captum', 'capere'] }),
    )
    expect(problemi.some((p) => p.includes('3-io'))).toBe(true)
  })

  it('segnala coniugazione "3-io" quando la 1a sing. non finisce in -io', () => {
    const problemi = validaVerbo(
      base({ coniugazione: '3-io', paradigma: ['rego', 'regis', 'rexi', 'rectum', 'regere'] }),
    )
    expect(problemi.length).toBeGreaterThan(0)
  })

  it('segnala un supino che non finisce in -um', () => {
    const problemi = validaVerbo(base({ paradigma: ['amo', 'amas', 'amavi', 'amatus', 'amare'] }))
    expect(problemi.some((p) => p.includes('supino'))).toBe(true)
  })

  it('non segnala nulla per i verbi irregolari', () => {
    expect(validaVerbo(base({ coniugazione: 'irregolare', paradigma: ['sum', 'es', 'fui', null, 'esse'] }))).toEqual([])
  })
})

describe('validaTuttiIVerbi su data/verbi.json', () => {
  it('non trova nessun problema nei 50 verbi reali', () => {
    expect(validaTuttiIVerbi(verbi)).toEqual({})
  })
})

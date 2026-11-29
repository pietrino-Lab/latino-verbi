import { describe, expect, it } from 'vitest'
import { mescola } from './casuale.ts'

describe('mescola', () => {
  it('restituisce tutti gli elementi, senza perderne o duplicarne', () => {
    const originale = [1, 2, 3, 4, 5, 6, 7, 8]
    const risultato = mescola(originale)
    expect(risultato).toHaveLength(originale.length)
    expect([...risultato].sort((a, b) => a - b)).toEqual(originale)
  })

  it('non modifica l\'array originale', () => {
    const originale = [1, 2, 3]
    mescola(originale)
    expect(originale).toEqual([1, 2, 3])
  })

  it('con un solo elemento restituisce quell\'elemento', () => {
    expect(mescola(['x'])).toEqual(['x'])
  })

  it('con array vuoto restituisce array vuoto', () => {
    expect(mescola([])).toEqual([])
  })
})

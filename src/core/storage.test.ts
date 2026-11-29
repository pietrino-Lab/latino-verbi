import { afterEach, describe, expect, it, vi } from 'vitest'
import { leggi, rimuovi, scrivi } from './storage.ts'

interface Dato {
  numero: number
}

function eDato(v: unknown): v is Dato {
  return typeof v === 'object' && v !== null && typeof (v as Dato).numero === 'number'
}

afterEach(() => {
  vi.restoreAllMocks()
})

describe('scrivi e leggi', () => {
  it('fanno un round-trip', () => {
    scrivi('chiave', { numero: 42 })
    expect(leggi('chiave', eDato)).toEqual({ numero: 42 })
  })

  it('leggi su una chiave assente torna null', () => {
    expect(leggi('non-esiste', eDato)).toBeNull()
  })

  it('leggi su JSON corrotto torna null, senza lanciare', () => {
    localStorage.setItem('chiave', '{rotto')
    expect(leggi('chiave', eDato)).toBeNull()
  })

  it('leggi torna null se il validatore rifiuta la forma del dato', () => {
    localStorage.setItem('chiave', JSON.stringify({ altro: 'valore' }))
    expect(leggi('chiave', eDato)).toBeNull()
  })
})

describe('rimuovi', () => {
  it('fa sì che una lettura successiva torni null', () => {
    scrivi('chiave', { numero: 1 })
    rimuovi('chiave')
    expect(leggi('chiave', eDato)).toBeNull()
  })
})

describe('storage non disponibile o che lancia', () => {
  it('scrivi non lancia se setItem lancia (es. quota piena)', () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new DOMException('quota piena')
    })
    expect(() => scrivi('chiave', { numero: 1 })).not.toThrow()
  })

  it('leggi torna null se getItem lancia (es. modalità privata)', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new DOMException('non disponibile')
    })
    expect(leggi('chiave', eDato)).toBeNull()
  })
})

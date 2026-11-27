import { describe, expect, it } from 'vitest'
import { normalizza } from './normalizzazione.ts'

describe('normalizza', () => {
  it('converte in minuscolo', () => {
    expect(normalizza('AMAVERUNT')).toBe('amaverunt')
  })

  it('toglie i macron e gli accenti', () => {
    expect(normalizza('amāvērunt')).toBe('amaverunt')
    expect(normalizza('amávit')).toBe('amavit')
  })

  it('riduce gli spazi multipli a uno solo e toglie quelli ai lati', () => {
    expect(normalizza('  amatus   est  ')).toBe('amatus est')
  })

  it('non equipara u/v o i/j', () => {
    expect(normalizza('iuvo')).toBe('iuvo')
    expect(normalizza('juvo')).toBe('juvo')
    expect(normalizza('iuvo')).not.toBe(normalizza('juvo'))
  })
})

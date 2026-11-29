import { describe, expect, it, vi } from 'vitest'
import { generaVerbo, verbi } from './engine/index.ts'
import type { ImpostazioniSalvate } from './sessione.ts'

const impostazioni: ImpostazioniSalvate = {
  modi: ['indicativo'],
  tempi: ['presente'],
  diatesi: ['attiva'],
  coniugazioni: ['1'],
  modalitaVerbi: 'tutti',
  verbiSelezionati: [],
  numeroDomande: 10,
}

// ultimeImpostazioni si legge una sola volta, al caricamento del modulo
// (esattamente come accade in produzione quando la pagina si ricarica):
// per testare la persistenza "tra un reload" bisogna forzare un nuovo
// caricamento del modulo con resetModules + un import dinamico.
async function ricaricaModulo() {
  vi.resetModules()
  return import('./sessione.ts')
}

describe('persistenza delle ultime impostazioni', () => {
  it('avviaSessione le salva, e si ritrovano dopo un "reload" del modulo', async () => {
    const { avviaSessione } = await ricaricaModulo()
    avviaSessione(impostazioni)

    const { leggiUltimeImpostazioni } = await ricaricaModulo()
    expect(leggiUltimeImpostazioni()).toEqual(impostazioni)
  })

  it('senza nessuna impostazione salvata, torna null', async () => {
    const { leggiUltimeImpostazioni } = await ricaricaModulo()
    expect(leggiUltimeImpostazioni()).toBeNull()
  })

  it('con dati corrotti in localStorage, torna null invece di lanciare', async () => {
    localStorage.setItem('latino-verbi:ultime-impostazioni', '{rotto')
    const { leggiUltimeImpostazioni } = await ricaricaModulo()
    expect(leggiUltimeImpostazioni()).toBeNull()
  })
})

describe('avviaRipasso', () => {
  it('imposta una sessione di tipo ripasso e non modifica le ultime impostazioni', async () => {
    const { avviaSessione, avviaRipasso, leggiSessioneAttiva, leggiUltimeImpostazioni } = await ricaricaModulo()
    avviaSessione(impostazioni)

    const amo = verbi.find((v) => v.id === 'amo')!
    const mazzo = [{ verbo: amo, forma: generaVerbo(amo)[0] }]
    avviaRipasso(mazzo)

    expect(leggiSessioneAttiva()).toEqual({ tipo: 'ripasso', mazzo })
    expect(leggiUltimeImpostazioni()).toEqual(impostazioni)
  })
})

describe('avviaSessione', () => {
  it('imposta la sessione attiva di tipo filtri', async () => {
    const { avviaSessione, leggiSessioneAttiva } = await ricaricaModulo()
    avviaSessione(impostazioni)
    expect(leggiSessioneAttiva()).toEqual({ tipo: 'filtri', impostazioni })
  })
})

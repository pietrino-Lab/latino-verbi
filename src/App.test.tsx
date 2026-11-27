import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from './App'

// Test segnaposto: verifica solo che la pipeline di Vitest funzioni.
// I test veri sul motore dei verbi arrivano nella Fase 1.
describe('App', () => {
  it('mostra il titolo del sito', () => {
    render(<App />)
    expect(
      screen.getByText('Latino: esercizi sui verbi'),
    ).toBeInTheDocument()
  })
})

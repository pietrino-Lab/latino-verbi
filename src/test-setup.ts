import { cleanup } from '@testing-library/react'
import '@testing-library/jest-dom/vitest'
import { afterEach } from 'vitest'

// Smonta i componenti renderizzati dopo ogni test: senza questo, più
// render() nello stesso file accumulano DOM e le query trovano doppioni.
afterEach(cleanup)

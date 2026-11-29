// Registro dei moduli disponibili: la home costruisce il menu da questo
// elenco. Quando arriverà il modulo Sostantivi basterà aggiungerlo qui.
import type { Modulo } from '../core/index.ts'
import { moduloVerbi } from './verbi/index.ts'

export const moduli: Modulo[] = [moduloVerbi]

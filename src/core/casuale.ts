// Mescola generico (Fisher-Yates), usato per pescare le domande degli
// esercizi senza modificare l'array originale.
export function mescola<T>(lista: readonly T[]): T[] {
  const copia = [...lista]
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copia[i], copia[j]] = [copia[j], copia[i]]
  }
  return copia
}

import { vaiA } from '../useHashRoute.ts'

interface CardProps {
  titolo: string
  descrizione?: string
  href?: string
  etichetta?: string
}

// Card cliccabile (se ha un href) o disabilitata (senza href, o con
// un'etichetta come "in arrivo"), usata in Home e nella pagina Verbi.
export function Card({ titolo, descrizione, href, etichetta }: CardProps) {
  const contenuto = (
    <>
      <h2>{titolo}</h2>
      {descrizione && <p>{descrizione}</p>}
      {etichetta && <span className="card-etichetta">{etichetta}</span>}
    </>
  )

  if (!href) {
    return <div className="card card-disabilitata">{contenuto}</div>
  }

  return (
    <a
      className="card"
      href={href}
      onClick={(e) => {
        e.preventDefault()
        vaiA(href)
      }}
    >
      {contenuto}
    </a>
  )
}

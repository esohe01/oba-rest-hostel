import { useEffect } from 'react'

type PageIntroProps = {
  eyebrow: string
  title: string
  description: string
}

export function PageIntro({ eyebrow, title, description }: PageIntroProps) {
  useEffect(() => {
    document.title = `${title} | Oba’s Rest Hotel`
  }, [title])

  return (
    <section className="page-banner">
      <div className="content-container">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p className="page-banner__description">{description}</p>
      </div>
    </section>
  )
}

import { useEffect } from 'react'

type PageIntroProps = {
  eyebrow: string
  title: string
  description: string
  image?: string
  imageAlt?: string
}

export function PageIntro({ eyebrow, title, description, image, imageAlt = '' }: PageIntroProps) {
  useEffect(() => {
    document.title = `${title} | Oba’s Rest Hotel`
  }, [title])

  return (
    <section className={`page-banner${image ? ' page-banner--image' : ''}`}>
      {image && <img className="page-banner__image" src={image} alt={imageAlt} fetchPriority="high" />}
      <div className="content-container">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p className="page-banner__description">{description}</p>
      </div>
    </section>
  )
}

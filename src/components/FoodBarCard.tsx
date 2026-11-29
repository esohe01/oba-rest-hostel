type FoodBarCardProps = {
  image: string
  alt: string
  revealIndex: number
  featured?: boolean
}

export function FoodBarCard({ image, alt, revealIndex, featured = false }: FoodBarCardProps) {
  return (
    <article
      className={`food-card${featured ? ' food-card--featured' : ''}`}
      data-home-reveal="room"
      data-home-reveal-index={revealIndex}
    >
      <img src={image} alt={alt} loading="lazy" decoding="async" />
    </article>
  )
}

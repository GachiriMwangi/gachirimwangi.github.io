import { FiImage, FiUser } from 'react-icons/fi'

/**
 * Ikon-style section title: script kicker + uppercase heading + optional intro.
 */
export function SectionTitle({ kicker, title, intro, center = false, light = false }) {
  return (
    <div className={`sec-title${center ? ' sec-title--center' : ''}${light ? ' sec-title--light' : ''}`}>
      {kicker && <p className="sec-title__kicker">{kicker}</p>}
      <h2 className="sec-title__heading">{title}</h2>
      {intro && <p className="sec-title__intro">{intro}</p>}
    </div>
  )
}

/**
 * An image, or — when `src` is empty — a labelled placeholder showing
 * what belongs there and the recommended size, so the layout keeps its shape.
 */
export function ImageSlot({ src, alt, label, hint, ratio = '16 / 9', kind = 'image', className = '' }) {
  return (
    <div className={`image-slot ${className}`} style={{ aspectRatio: ratio }}>
      {src ? (
        <img src={src} alt={alt} loading="lazy" />
      ) : (
        <div className="image-slot__empty" role="img" aria-label={`${label || alt} (image coming soon)`}>
          {kind === 'person' ? <FiUser /> : <FiImage />}
          <span className="image-slot__label">{label || alt}</span>
          {hint && <small>{hint}</small>}
        </div>
      )}
    </div>
  )
}

export function Tags({ items }) {
  if (!items?.length) return null
  return (
    <ul className="tags">
      {items.map(t => <li key={t}>{t}</li>)}
    </ul>
  )
}

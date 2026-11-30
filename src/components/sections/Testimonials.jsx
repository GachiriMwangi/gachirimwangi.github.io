import { Link } from 'react-router-dom'
import { FiArrowRight } from 'react-icons/fi'
import { testimonials, findSystem, findWork } from '../../data'
import { SectionTitle } from '../ui'
import { useSectionNav, sectionLink } from '../nav'

function RelatedLink({ slug }) {
  const go = useSectionNav()
  const system = findSystem(slug)
  if (system) return <Link className="quote-card__link" to={`/systems/${slug}`}>About {system.name} <FiArrowRight /></Link>
  const work = findWork(slug)
  if (work && !work.hidden) return <a className="quote-card__link" {...sectionLink(go, slug)}>See the project <FiArrowRight /></a>
  return null
}

export function QuoteCard({ t }) {
  return (
    <figure className="quote-card">
      <span className="quote-card__mark" aria-hidden="true">“</span>
      <blockquote>{t.text}</blockquote>
      <figcaption className="quote-card__author">
        <span className="quote-card__avatar">
          {t.avatar ? <img src={t.avatar} alt="" /> : t.initials}
        </span>
        <span>
          <strong>{t.name}</strong>
          <small>{t.role}, {t.org}</small>
        </span>
      </figcaption>
      <RelatedLink slug={t.relatesTo} />
    </figure>
  )
}

export default function Testimonials() {
  return (
    <section id="testimonials" className="section">
      <div className="container">
        <SectionTitle kicker="Testimonials" title="What clients say" center />
        <div className="quotes__grid">
          {testimonials.map(t => <QuoteCard key={t.id} t={t} />)}
        </div>
      </div>
    </section>
  )
}

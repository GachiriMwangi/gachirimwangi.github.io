import { Link } from 'react-router-dom'
import { FiArrowRight } from 'react-icons/fi'
import { systems, systemsIntro } from '../../data'
import { ImageSlot, SectionTitle } from '../ui'

export default function Systems() {
  return (
    <section id="systems" className="section">
      <div className="container">
        <SectionTitle kicker="GarviTek IT Solutions" title="Systems I've led" intro={systemsIntro} center />

        <div className="systems__grid">
          {systems.map(s => <SystemCard key={s.slug} system={s} />)}
        </div>
      </div>
    </section>
  )
}

export function SystemCard({ system: s }) {
  return (
    <Link to={`/systems/${s.slug}`} className="case-card">
      <div className="case-card__media">
        <ImageSlot src={s.image} alt={`${s.name} screenshot`} label={`${s.name} image`} hint="1280 × 800px · 16:10" ratio="16 / 10" />
        <div className="case-card__overlay">
          <p>{s.oneLine}</p>
          <span className="case-card__more">View system <FiArrowRight /></span>
        </div>
        <span className="case-card__status">{s.status}</span>
      </div>
      <div className="case-card__body">
        <p className="case-card__industry">{s.industry}</p>
        <h3 className="case-card__name">{s.name}</h3>
        <p className="case-card__category">{s.category}</p>
      </div>
    </Link>
  )
}

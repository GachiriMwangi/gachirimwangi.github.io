import { FiBriefcase, FiBookOpen, FiTrendingUp, FiCode, FiAward } from 'react-icons/fi'
import { journey } from '../../data'
import { SectionTitle } from '../ui'

const types = {
  business:   { label: 'Business',   Icon: FiTrendingUp },
  experience: { label: 'Experience', Icon: FiBriefcase },
  education:  { label: 'Education',  Icon: FiBookOpen },
  project:    { label: 'Project',    Icon: FiCode },
  course:     { label: 'Courses',    Icon: FiAward },
}

export default function Journey() {
  return (
    <section id="journey" className="section section--grey">
      <div className="container">
        <SectionTitle kicker="My journey" title="Education and experience" center />

        <ol className="timeline">
          {journey.map((j, i) => {
            const { label, Icon } = types[j.type] || types.experience
            return (
              <li key={i} className={`timeline__item timeline__item--${j.type}`}>
                <span className="timeline__dot"><Icon /></span>
                <div className="timeline__card">
                  <div className="timeline__meta">
                    <span className="timeline__date">{j.date}</span>
                    <span className={`timeline__type timeline__type--${j.type}`}>{label}</span>
                  </div>
                  <h3 className="timeline__title">{j.title}</h3>
                  <p className="timeline__where">{j.where}</p>
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}

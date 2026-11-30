import { FiMapPin, FiBookOpen, FiBriefcase } from 'react-icons/fi'
import { personal } from '../../data'
import { ImageSlot, SectionTitle } from '../ui'

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container about__grid">
        <div className="about__photo">
          <ImageSlot
            src={personal.photos.about}
            alt={`${personal.name} at work`}
            label="About photo"
            hint="800 × 1000px · 4:5"
            ratio="4 / 5"
            kind="person"
          />
          <div className="about__photo-accent" aria-hidden="true" />
        </div>

        <div>
          <SectionTitle kicker="About me" title="Software that fits the way organisations really work" />
          <div className="about__bio">
            {personal.longBio.map((p, i) => <p key={i}>{p}</p>)}
          </div>

          <ul className="about__facts">
            <li><FiBriefcase /> {personal.titleLine}</li>
            <li><FiBookOpen /> {personal.degree}, JKUAT</li>
            <li><FiMapPin /> {personal.location}</li>
          </ul>
        </div>
      </div>

      <div className="container">
        <ul className="stats">
          {personal.stats.map(s => (
            <li key={s.label} className="stats__item">
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

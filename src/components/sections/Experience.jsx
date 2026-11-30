import { FiHome, FiCpu, FiGlobe, FiFeather } from 'react-icons/fi'
import { experience } from '../../data'
import { SectionTitle } from '../ui'

const icons = { building: FiHome, cpu: FiCpu, globe: FiGlobe, sparkle: FiFeather }

function ServiceBox({ item }) {
  const Icon = icons[item.icon] || FiGlobe
  return (
    <div className="service-box">
      <div className="service-box__icon"><Icon /></div>
      <h3 className="service-box__title">{item.name}</h3>
      <p className="service-box__text">{item.description}</p>
      {item.via && <p className="service-box__via">{item.via}</p>}
    </div>
  )
}

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <SectionTitle kicker="Experience beyond builds" title="Systems I know inside and out" intro={experience.intro} center />

        <div className="experience__groups">
          <div>
            <h3 className="experience__group-title">Systems I've worked with</h3>
            <div className="services__grid">
              {experience.workedWith.map(it => <ServiceBox key={it.name} item={it} />)}
            </div>
          </div>
          <div>
            <h3 className="experience__group-title">Systems I've renovated</h3>
            <div className="services__grid">
              {experience.renovated.map(it => <ServiceBox key={it.name} item={it} />)}
            </div>
          </div>
        </div>

        <p className="experience__closing">{experience.closing}</p>
      </div>
    </section>
  )
}

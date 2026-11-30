import { FiAward } from 'react-icons/fi'
import { skills, courses } from '../../data'
import { SectionTitle } from '../ui'

export default function Skills() {
  return (
    <section id="skills" className="section section--grey">
      <div className="container skills__layout">
        <div>
          <SectionTitle
            kicker="Skills and stack"
            title="What I work with"
            intro="React on the front, Laravel at the core, SQL underneath, and AI where it is actually useful."
          />

          <div className="courses">
            <h3 className="courses__title">Courses</h3>
            <ul>
              {courses.map(c => (
                <li key={c.name}>
                  <FiAward />
                  <div>
                    <strong>{c.name}</strong>
                    <span>{c.provider} · {c.date}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="skills__grid">
          {skills.map(g => (
            <div key={g.group} className="skill-group">
              <h3 className="skill-group__title">{g.group}</h3>
              <ul className="tags">
                {g.items.map(i => <li key={i}>{i}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

import { FiCheck, FiExternalLink, FiMail, FiMapPin } from 'react-icons/fi'
import { roles } from '../../data'
import { SectionTitle } from '../ui'

export default function Roles() {
  return (
    <section id="roles" className="section section--grey">
      <div className="container">
        <SectionTitle
          kicker="Two roles"
          title="Where I work today"
          intro="Two hats, kept separate: leading the business at GarviTek, and leading technical support at Kusoya."
          center
        />

        <div className="roles__grid">
          {roles.map(r => (
            <article key={r.id} className="role-card">
              <header className="role-card__head">
                <div className="role-card__logo">
                  {r.logo
                    ? <img src={r.logo} alt={`${r.org} logo`} />
                    : <span aria-hidden="true">{r.mark}</span>}
                </div>
                <div>
                  <p className="role-card__dates">{r.start} – {r.end}</p>
                  <h3 className="role-card__title">{r.title}</h3>
                  <p className="role-card__org">
                    {r.orgUrl
                      ? <a href={r.orgUrl} target="_blank" rel="noreferrer">{r.org} <FiExternalLink /></a>
                      : r.org}
                    <span className="role-card__loc"><FiMapPin /> {r.location}</span>
                  </p>
                </div>
              </header>

              <p className="role-card__summary">{r.summary}</p>
              <ul className="checklist">
                {r.highlights.map(h => <li key={h}><FiCheck />{h}</li>)}
              </ul>

              {r.contact && (
                <a className="role-card__contact" href={`mailto:${r.contact}`}><FiMail /> {r.contact}</a>
              )}

              {r.previous && (
                <div className="role-card__previous">
                  <p className="role-card__dates">{r.previous.start} – {r.previous.end} · {r.previous.location}</p>
                  <h4>{r.previous.title}</h4>
                  <ul className="checklist checklist--small">
                    {r.previous.highlights.map(h => <li key={h}><FiCheck />{h}</li>)}
                  </ul>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

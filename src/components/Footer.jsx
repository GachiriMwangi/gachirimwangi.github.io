import { Link } from 'react-router-dom'
import { FiLinkedin, FiGithub, FiMail, FiPhone, FiMapPin, FiGlobe } from 'react-icons/fi'
import { personal, systems } from '../data'
import { navLinks, useSectionNav, sectionLink } from './nav'

export default function Footer() {
  const go = useSectionNav()
  const { contacts } = personal

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer__grid">
          <div>
            <Link to="/" className="logo logo--footer">{personal.firstName}<span>.</span></Link>
            <p className="footer__text">{personal.shortBio}</p>
            <div className="footer__social">
              <a href={contacts.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><FiLinkedin /></a>
              <a href={contacts.github} target="_blank" rel="noreferrer" aria-label="GitHub"><FiGithub /></a>
              <a href={`mailto:${contacts.email}`} aria-label="Email"><FiMail /></a>
            </div>
          </div>

          <div>
            <h4 className="footer__title">Navigation</h4>
            <ul className="footer__links">
              {navLinks.map(l => (
                <li key={l.id}><a {...sectionLink(go, l.id)}>{l.label}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="footer__title">Systems I've led</h4>
            <ul className="footer__links">
              {systems.map(s => (
                <li key={s.slug}><Link to={`/systems/${s.slug}`}>{s.name}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="footer__title">Contact</h4>
            <ul className="footer__contact">
              <li><FiMail /><a href={`mailto:${contacts.email}`}>{contacts.email}</a></li>
              <li><FiMail /><a href={`mailto:${contacts.businessEmail}`}>{contacts.businessEmail}</a></li>
              <li><FiPhone /><a href={`tel:${contacts.phone.replace(/\s/g, '')}`}>{contacts.phone}</a></li>
              <li><FiGlobe /><a href={contacts.garvitek} target="_blank" rel="noreferrer">garviteksolutions.com</a></li>
              <li><FiMapPin />{personal.location}</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container">
          © {new Date().getFullYear()} {personal.name}. All rights reserved.
        </div>
      </div>
    </footer>
  )
}

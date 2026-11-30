import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { FiMail, FiPhone, FiMapPin, FiLinkedin, FiGithub, FiMenu, FiX } from 'react-icons/fi'
import { personal } from '../data'
import { navLinks, useSectionNav, sectionLink, demoSearch } from './nav'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const go = useSectionNav()
  const { contacts } = personal

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const link = (id, search) => {
    const props = sectionLink(go, id, search)
    return { ...props, onClick: e => { setOpen(false); props.onClick(e) } }
  }

  return (
    <header className={`site-header${scrolled ? ' is-fixed' : ''}`}>
      {/* Top bar */}
      <div className="header-top">
        <div className="container header-top__inner">
          <ul className="header-top__info">
            <li><FiMail /><a href={`mailto:${contacts.email}`}>{contacts.email}</a></li>
            <li><FiPhone /><a href={`tel:${contacts.phone.replace(/\s/g, '')}`}>{contacts.phone}</a></li>
            <li className="hide-sm"><FiMapPin />{personal.location}</li>
          </ul>
          <div className="header-top__social">
            <a href={contacts.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><FiLinkedin /></a>
            <a href={contacts.github} target="_blank" rel="noreferrer" aria-label="GitHub"><FiGithub /></a>
          </div>
        </div>
      </div>

      {/* Main bar */}
      <div className="header-main">
        <div className="container header-main__inner">
          <Link to="/" className="logo" onClick={() => setOpen(false)}>
            {personal.firstName}<span>.</span>
          </Link>

          <nav className={`main-nav${open ? ' is-open' : ''}`} aria-label="Main">
            {navLinks.map(l => (
              <a key={l.id} {...link(l.id)}>{l.label}</a>
            ))}
            <a className="btn btn-primary main-nav__cta" {...link('contact', demoSearch())}>
              Book a demo
            </a>
          </nav>

          <button
            className="nav-toggle"
            onClick={() => setOpen(o => !o)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </div>
    </header>
  )
}

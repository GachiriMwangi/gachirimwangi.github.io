import { useLocation, useNavigate } from 'react-router-dom'

export const navLinks = [
  { id: 'about',    label: 'About' },
  { id: 'roles',    label: 'Roles' },
  { id: 'systems',  label: 'Systems' },
  { id: 'work',     label: 'Work' },
  { id: 'skills',   label: 'Skills' },
  { id: 'journey',  label: 'Journey' },
  { id: 'contact',  label: 'Contact' },
]

export function scrollToId(id) {
  const el = document.getElementById(id)
  if (!el) return false
  const headerOffset = 80
  const top = el.getBoundingClientRect().top + window.scrollY - headerOffset
  window.scrollTo({ top, behavior: 'smooth' })
  return true
}

/**
 * Returns go(id, search?) — scrolls to a home-page section,
 * navigating back to the home page first when on a system page.
 * `search` (e.g. '?topic=demo&system=mymjengo') pre-fills the contact form.
 */
export function useSectionNav() {
  const location = useLocation()
  const navigate = useNavigate()

  return function go(id, search = '') {
    if (location.pathname === '/' && !search) {
      if (scrollToId(id)) {
        window.history.replaceState(null, '', `/#${id}`)
        return
      }
    }
    navigate(`/${search}#${id}`)
  }
}

/** Props for an <a> that scrolls to a section: <a {...sectionLink(go, 'contact')}> */
export function sectionLink(go, id, search = '') {
  return {
    href: `/${search}#${id}`,
    onClick: e => {
      e.preventDefault()
      go(id, search)
    },
  }
}

export const demoSearch = slug =>
  slug ? `?topic=demo&system=${encodeURIComponent(slug)}` : '?topic=demo'

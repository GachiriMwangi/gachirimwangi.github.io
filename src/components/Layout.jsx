import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'
import { scrollToId } from './nav'
import '../styles.css'

export default function Layout() {
  const { pathname, hash, search } = useLocation()

  // On route change: jump to the #section if there is one, otherwise to the top.
  useEffect(() => {
    if (hash) {
      const id = decodeURIComponent(hash.slice(1))
      // Wait a frame so the new page has rendered.
      const t = setTimeout(() => scrollToId(id), 60)
      return () => clearTimeout(t)
    }
    window.scrollTo(0, 0)
  }, [pathname, hash, search])

  return (
    <>
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  )
}

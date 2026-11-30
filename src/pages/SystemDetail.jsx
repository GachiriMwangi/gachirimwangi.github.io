import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Head } from 'vite-react-ssg'
import { FiArrowLeft, FiArrowRight, FiCalendar, FiCheck, FiExternalLink } from 'react-icons/fi'
import { personal, systems, testimonials, findSystem } from '../data'
import { ImageSlot, Tags } from '../components/ui'
import { QuoteCard } from '../components/sections/Testimonials'
import { useSectionNav, sectionLink, demoSearch } from '../components/nav'
import NotFound from './NotFound'

// Large screenshot plus clickable thumbnails. With no screenshots yet, it shows labelled placeholders.
function Screenshots({ s }) {
  const shots = [s.image, ...s.gallery].filter(Boolean)
  const [active, setActive] = useState(0)

  return (
    <>
      <ImageSlot src={shots[active] ?? null} alt={`${s.name} screenshot ${active + 1} of ${shots.length}`} label={`${s.name} main image`} hint="1600 × 1000px · 16:10" ratio="16 / 10" className="detail__hero-img" />

      {shots.length === 0 && (
        <div className="detail__gallery">
          {[1, 2, 3].map(i => <ImageSlot key={i} src={null} label={`Screenshot ${i}`} hint="16:10" ratio="16 / 10" />)}
        </div>
      )}

      {shots.length > 1 && (
        <div className="detail__gallery">
          {shots.map((img, i) => (
            <button
              key={img}
              type="button"
              className={`detail__thumb${i === active ? ' is-active' : ''}`}
              aria-label={`Show screenshot ${i + 1}`}
              aria-pressed={i === active}
              onClick={() => setActive(i)}
            >
              <ImageSlot src={img} alt="" ratio="16 / 10" />
            </button>
          ))}
        </div>
      )}
    </>
  )
}

export default function SystemDetail() {
  const { slug } = useParams()
  const go = useSectionNav()
  const s = findSystem(slug)
  if (!s) return <NotFound />

  const index = systems.indexOf(s)
  const prev = systems[(index - 1 + systems.length) % systems.length]
  const next = systems[(index + 1) % systems.length]
  const story = s.clientStory && testimonials.find(t => t.id === s.clientStory)

  const facts = [
    ['Category', s.category],
    ['Industry', s.industry],
    ['Built for', s.audience],
    ['Organisation', s.org],
    ['My role', s.myRole],
    ['Status', s.status],
    ['Launched', s.launched],
  ].filter(([, v]) => v)

  return (
    <>
      <Head>
        <title>{`${s.name}: ${s.category} · ${personal.name}`}</title>
        <meta name="description" content={s.oneLine} />
        <link rel="canonical" href={`https://gachirimwangi.github.io/systems/${s.slug}`} />
      </Head>

      <section
        className="page-title"
        style={{ backgroundImage: personal.photos.background ? `url(${personal.photos.background})` : undefined }}
      >
        <div className="container">
          <p className="sec-title__kicker">{s.industry}</p>
          <h1 className="page-title__heading">{s.name}</h1>
          <p className="page-title__sub">{s.oneLine}</p>
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <a {...sectionLink(go, 'systems')}>Systems</a>
            <span>/</span>
            <span aria-current="page">{s.name}</span>
          </nav>
        </div>
      </section>

      <section className="section">
        <div className="container detail__grid">
          <div className="detail__main">
            <Screenshots key={s.slug} s={s} />

            <h2 className="detail__heading">Overview</h2>
            <p className="detail__lead">{s.oneLine}</p>
            {s.detail && <p>{s.detail}</p>}

            <h2 className="detail__heading">Highlights</h2>
            <ul className="checklist checklist--grid">
              {s.highlights.map(h => <li key={h}><FiCheck />{h}</li>)}
            </ul>

            {s.stack.length > 0 && (
              <>
                <h2 className="detail__heading">Tech stack</h2>
                <Tags items={s.stack} />
              </>
            )}

            {story && (
              <>
                <h2 className="detail__heading">Client story</h2>
                <QuoteCard t={{ ...story, relatesTo: null }} />
              </>
            )}
          </div>

          <aside className="detail__aside">
            <div className="info-box">
              <h3 className="info-box__title">System information</h3>
              <dl>
                {facts.map(([k, v]) => (
                  <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
                ))}
              </dl>
            </div>

            <div className="demo-box">
              <h3>See {s.name} in action</h3>
              <p>{s.name} is live. Book a walkthrough and I'll show you how it fits your organisation.</p>
              <a className="btn btn-light btn-block" {...sectionLink(go, 'contact', demoSearch(s.slug))}>
                <FiCalendar /> Book a demo
              </a>
              {s.demo.url && (
                <a className="btn btn-outline-light btn-block" href={s.demo.url} target="_blank" rel="noreferrer">
                  <FiExternalLink /> Open live demo
                </a>
              )}
            </div>
          </aside>
        </div>

        <div className="container">
          <nav className="detail__pager" aria-label="Other systems">
            <Link to={`/systems/${prev.slug}`}>
              <FiArrowLeft />
              <span><small>Previous</small>{prev.name}</span>
            </Link>
            <Link to={`/systems/${next.slug}`} className="detail__pager-next">
              <span><small>Next</small>{next.name}</span>
              <FiArrowRight />
            </Link>
          </nav>
        </div>
      </section>
    </>
  )
}

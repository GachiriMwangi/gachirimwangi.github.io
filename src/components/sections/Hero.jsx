import { FiArrowRight, FiDownload, FiCalendar } from 'react-icons/fi'
import { personal } from '../../data'
import useTypingAnimation from '../../hooks/useTypingAnimation'
import { useSectionNav, sectionLink, demoSearch } from '../nav'
import { ImageSlot } from '../ui'

export default function Hero() {
  const typed = useTypingAnimation(personal.typing, 80)
  const go = useSectionNav()

  return (
    <section
      id="home"
      className="hero"
      style={{ backgroundImage: personal.photos.background ? `url(${personal.photos.background})` : undefined }}
    >
      <div className="container hero__grid">
        <div className="hero__content">
          <p className="hero__kicker">Hi, I'm {personal.firstName}</p>
          <h1 className="hero__title">{personal.name}</h1>
          <p className="hero__typing" aria-label={personal.typing.join(', ')}>
            <span aria-hidden="true">{typed}</span><span className="hero__caret" aria-hidden="true" />
          </p>
          <p className="hero__tagline">{personal.tagline}</p>

          <div className="hero__actions">
            <a className="btn btn-primary" {...sectionLink(go, 'systems')}>
              See the systems I've led <FiArrowRight />
            </a>
            <a className="btn btn-light" {...sectionLink(go, 'contact', demoSearch())}>
              <FiCalendar /> Book a demo
            </a>
          </div>
          <a className="hero__cv" href={personal.cvPath} target="_blank" rel="noreferrer">
            <FiDownload /> Download CV
          </a>
        </div>

        <div className="hero__photo">
          <div className="hero__photo-frame" aria-hidden="true" />
          <ImageSlot
            src={personal.photos.hero}
            alt={`Portrait of ${personal.name}`}
            label="Hero portrait"
            hint="900 × 1200px · 3:4"
            ratio="3 / 4"
            kind="person"
          />
          <div className="hero__badge">
            <strong>6</strong>
            <span>industry systems<br />in production</span>
          </div>
        </div>
      </div>
    </section>
  )
}

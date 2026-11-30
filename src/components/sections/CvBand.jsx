import { FiDownload, FiFileText } from 'react-icons/fi'
import { personal } from '../../data'

export default function CvBand() {
  return (
    <section
      id="resume"
      className="cta-band"
      style={{ backgroundImage: personal.photos.background ? `url(${personal.photos.background})` : undefined }}
    >
      <div className="container cta-band__inner">
        <div>
          <p className="sec-title__kicker">CV and resume</p>
          <h2 className="cta-band__title">The full story, on paper</h2>
          <p className="cta-band__text">
            Roles, systems, education and courses in one document.
          </p>
        </div>
        <div className="cta-band__actions">
          <a className="btn btn-primary" href={personal.cvPath} target="_blank" rel="noreferrer">
            <FiDownload /> Download CV
          </a>
          {personal.resumePath && (
            <a className="btn btn-light" href={personal.resumePath} target="_blank" rel="noreferrer">
              <FiFileText /> One-page resume
            </a>
          )}
        </div>
      </div>
    </section>
  )
}

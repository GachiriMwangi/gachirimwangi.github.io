import { Link } from 'react-router-dom'
import { Head } from 'vite-react-ssg'
import { personal } from '../data'

export default function NotFound() {
  return (
    <>
      <Head>
        <title>{`Page not found · ${personal.name}`}</title>
        <meta name="robots" content="noindex" />
      </Head>
      <section
        className="page-title page-title--full"
        style={{ backgroundImage: personal.photos.background ? `url(${personal.photos.background})` : undefined }}
      >
        <div className="container">
          <p className="sec-title__kicker">404</p>
          <h1 className="page-title__heading">Page not found</h1>
          <p className="page-title__sub">That page doesn't exist, or it has moved.</p>
          <Link to="/" className="btn btn-primary">Back to the home page</Link>
        </div>
      </section>
    </>
  )
}

import { Head } from 'vite-react-ssg'
import { personal } from '../data'
import Hero from '../components/sections/Hero'
import About from '../components/sections/About'
import Roles from '../components/sections/Roles'
import Systems from '../components/sections/Systems'
import OtherWork from '../components/sections/OtherWork'
import Experience from '../components/sections/Experience'
import Skills from '../components/sections/Skills'
import Process from '../components/sections/Process'
import Journey from '../components/sections/Journey'
import Testimonials from '../components/sections/Testimonials'
import CvBand from '../components/sections/CvBand'
import Contact from '../components/sections/Contact'

export default function Home() {
  return (
    <>
      <Head>
        <title>{`${personal.name} · ${personal.titleLine}`}</title>
        <meta name="description" content={personal.shortBio} />
        <link rel="canonical" href="https://gachirimwangi.github.io/" />
      </Head>
      <Hero />
      <About />
      <Roles />
      <Systems />
      <OtherWork />
      <Experience />
      <Skills />
      <Process />
      <Journey />
      <Testimonials />
      <CvBand />
      <Contact />
    </>
  )
}
